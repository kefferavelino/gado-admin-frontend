interface FilterConfig{
  fieldPath: string,
  opStr: WhereFilterOp,
  value: any
}

interface QueryConfig {
  path: string, //  path to collection
  field: string, // field to orderBy
  limit: number, // limit per query
  direction: 'asc'|'desc', // order direction
  initialFilter: FilterConfig,
  filters: FilterConfig[], //optional query filters using WHERE operator
  prepend: boolean // prepend to source?
}

import { Injectable } from '@angular/core';

import { AngularFirestore, AngularFirestoreCollection, CollectionReference, Query } from '@angular/fire/firestore';
import { WhereFilterOp } from '@firebase/firestore-types'
import { Observable, BehaviorSubject, Subject } from 'rxjs';
import { shareReplay, scan, take, tap, startWith, switchMap} from 'rxjs/operators'

@Injectable({
  providedIn: 'root'
})
export class PaginatorService {

  // Source data
  private _done = new BehaviorSubject(false);
  private _loading = new BehaviorSubject(false);
  private _data = new BehaviorSubject([]);
  private _reset = new Subject();

  public query: QueryConfig;

  // Observable data
  public data: Observable<any>;
  public done: Observable<boolean> = this._done.asObservable();
  public loading: Observable<boolean> = this._loading.asObservable();

  constructor(private afs: AngularFirestore) { }

  // Initial query sets options and defines the Observable
  // passing opts will override the defaults

  init(path: string, field: string, opts?: any) {

    this.query = {
      path,
      field,
      limit: 4,
      direction: 'asc',
      prepend: false,
      filters: [],
      initialFilter: undefined,
      ...opts
    }

    //clear subject
    this._done.next(false)

    const first = this.afs.collection(this.query.path, ref => {
      return this.buildQuery(ref, this.query)
      .limit(this.query.limit)
    })

    this.mapAndUpdate(first)

    // Create the observable array for consumption in components
    this.data = this._reset.pipe(
      startWith(this._accumulator(this._data)),
      switchMap(() => this._accumulator(this._data)),
      shareReplay(1)
    )
  }


  //resets data
  reset(path: string, field: string, opts?: any){
    this.query = {
      path,
      field,
      limit: 4,
      direction: 'asc',
      prepend: false,
      filters: [],
      initialFilter: undefined,
      ...opts
    }

    //clear subject
    this._done.next(false)
    this._data.next([])
    this._reset.next()

    const first = this.afs.collection(this.query.path, ref => {
      return this.buildQuery(ref, this.query)
      .limit(this.query.limit)
    })

    this.mapAndUpdate(first)

  }


  // Retrieves additional data from firestore
  more(limit: number) {
    const cursor = this.getCursor()

    const more = this.afs.collection(this.query.path, ref => {
      return this.buildQuery(ref, this.query)
              .limit(limit)
              .startAfter(cursor)
    })
    this.mapAndUpdate(more)
  }

  // Reorder
  reorder(field: string, direction: 'asc'|'desc'){
    this.reset(this.query.path, field, {limit: this.query.limit, direction: direction, prepend: this.query.prepend, initialFilter: this.query.initialFilter})
  }

  //Filter data
  filter(filters: FilterConfig[]){
    this.reset(this.query.path, this.query.field, {limit: this.query.limit, prepend: this.query.prepend, initialFilter: this.query.initialFilter, filters: filters})
  }

  //transform fetched data (to be used when extended)
  transformData(data: any[]): any[]{
    return data
  }

  //build Query with specified parameters
  private buildQuery(ref: CollectionReference, query: QueryConfig): Query{
    let queryRef
    if( query.field) queryRef = ref.orderBy(this.query.field, this.query.direction)
    if (query.initialFilter) queryRef = queryRef.where(query.initialFilter.fieldPath, query.initialFilter.opStr, query.initialFilter.value)
    for (let filter of query.filters){
      queryRef = queryRef.where(filter.fieldPath, filter.opStr, filter.value)
    }
    return queryRef
  }

  // Determines the doc snapshot to paginate query
  private getCursor() {
    const current = this._data.value
    if (current.length) {
      return this.query.prepend ? current[0].doc : current[current.length - 1].doc
    }
    return null
  }


  // Maps the snapshot to usable format the updates source
  private mapAndUpdate(col: AngularFirestoreCollection<any>) {

    if (this._done.value || this._loading.value) { return };

    // loading
    this._loading.next(true)

    // Map snapshot with doc ref (needed for cursor)
    return col.snapshotChanges().pipe(
      tap( arr => {
        let values = arr.map(snap => {
          const data = snap.payload.doc.data()
          const doc = snap.payload.doc
          return { ...data, doc }
        })

        // If prepending, reverse the batch order
        values = this.query.prepend ? values.reverse() : values

        // update source with new values, done loading
        this._data.next(this.transformData(values))

        this._loading.next(false)

        // no more values, mark done
        if (!values.length) {
          this._done.next(true)
        }
      }),
      take(1)
    ).subscribe()
  }

  private _accumulator(_data: BehaviorSubject<any[]>): Observable<any[]>{
    return _data.asObservable().pipe(
      scan( (acc, val) => {
        return this.query.prepend ? val.concat(acc) : acc.concat(val)
      }, []),
      shareReplay(1)
    )
  }


}
