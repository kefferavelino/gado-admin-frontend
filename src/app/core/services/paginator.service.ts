interface FilterConfig{
  fieldPath: string,
  opStr: string,
  value: any
}

interface QueryConfig {
  path: string, //  path to collection
  field: string, // field to orderBy
  limit: number, // limit per query
  direction: 'asc'|'desc', // order direction
  initialFilter: FilterConfig,
  select: string, //optional to select fields to return
  filters: FilterConfig[], //optional query filters using WHERE operator
  prepend: boolean // prepend to source?
}

//import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { Observable, BehaviorSubject, Subject, Subscription, of } from 'rxjs';
import { scan, take, startWith, switchMap, map} from 'rxjs/operators'
import { FarmService } from 'src/app/core/services/farm.service';
import { API_URI } from '../../../environments/environment'

// @Injectable({
//   providedIn: 'root'
// })
export abstract class PaginatorService {

  // Source data
  private _done = new BehaviorSubject(false)
  private _loading = new BehaviorSubject(false)
  private _data = new BehaviorSubject([]);
  private _reset = new Subject;
  private _dataLength: number

  public query: QueryConfig;

  // Observable data
  public data: Observable<any>
  public nav : Observable<any>
  public done: Observable<boolean> = this._done.asObservable()
  public loading: Observable<boolean> = this._loading.asObservable()

  constructor(private http: HttpClient,
              private farmService: FarmService) { }

  private queryProperties = this.farmService.visibleFarms.join(',')

  httpSubscription: Subscription

  get name(){
    return 'paginator'
  }

  // Initial query sets options and defines the Observable
  // passing opts will override the defaults
  init(path: string, field: string, opts?: any) {
    this.query = {
      path,
      field,
      limit: 10,
      direction: 'asc',
      prepend: false,
      filters: [],
      initialFilter: undefined,
      ...opts
    }

    this.queryProperties = this.farmService.visibleFarms.join(',')

    //clear subject
    this._done.next(false)
    this._data.next([])

    //clear data length
    this._dataLength = 0
    const first = this.buildQuery(this.query)

    // Create the observable array for consumption in components
    this.data = this._reset.asObservable().pipe(
      startWith(this._accumulator(this._data, 'startWith')),
      switchMap(_ => this._accumulator(this._data, 'switchMap')),

    )

    console.log(first)
    this.mapAndUpdate(first)
  }

  getNav(id: string): Observable<any>{
    if(this.data) {
      return this.data.pipe(
        map(list => {
          const i = list.findIndex(item => item._id === id)
          const prev = list[i-1]?._id
          const next = list[i+1]?._id
          if(!next) this.more(10)
          return {prev, next}
        })
      )
    } else {
      return of({})
    }
  }


  //resets data
  reset(field: string, opts?: any){
    this.query = {
      path: this.query.path,
      field,
      limit: this.query.limit,
      direction: this.query.direction,
      prepend: this.query.prepend,
      filters: this.query.filters,
      initialFilter: this.query.initialFilter,
      select: this.query.select,
      ...opts
    }

    //clear subject
    this._done.next(false)
    this._data.next([])
    this._reset.next('reset function')

    //clear data length
    this._dataLength = 0

    const reset = this.buildQuery(this.query)
    this.mapAndUpdate(reset)
  }


  // Retrieves additional data from firestore
  more(limit: number) {
    //gets current data lenght to skip
    const skip = this._dataLength

    //build new query using limit provided and calculated skip
    const more = this.buildQuery(this.query, limit, skip)

    this.mapAndUpdate(more)
  }

  // Reorder
  reorder(field: string, direction: 'asc'|'desc'){
    this.reset(field, {limit: this.query.limit, direction: direction, prepend: this.query.prepend, initialFilter: this.query.initialFilter, select: this.query.select})
  }

  //Filter data
  filter(filters: FilterConfig[]){
    this.reset(this.query.field, {limit: this.query.limit, prepend: this.query.prepend, initialFilter: this.query.initialFilter, filters: filters, select: this.query.select})
  }

  //transform fetched data (to be used when extended)
  transformData(data: any[]): any[]{
    return data
  }

  //build Query with specified parameters
  private buildQuery(query: QueryConfig, limit: number = this.query.limit ,skip: number = 0): string{
    var quer = `${this.query.path}\?`

    //sort options
    if(query.field){
      let sortParam = query.field.split(" ").map(val => this.query.direction=='desc' ? `-${val}`: val).join(' ')
      quer = quer + `&sort=${sortParam}`
    }

    //initial filter
    if(query.initialFilter)
      quer = quer + `&${this.query.initialFilter.fieldPath}${this.query.initialFilter.opStr}=${this.query.initialFilter.value}`

    //apply filters
    for(let filter of query.filters){
      quer = quer + `&${filter.fieldPath}${filter.opStr}=${filter.value}`
    }

    quer = quer + `&property__in=${this.queryProperties}`

    if(query.select)
    quer = quer + `&select=${this.query.select}`

    //apply limits
    quer = quer + `&limit=${limit}&skip=${skip}`
    return quer

  }

  // Maps the snapshot to usable format the updates source
  private mapAndUpdate(qString: string) {
    if (this._done.value || this._loading.value) { return };

    // loading
    this._loading.next(true)



    this.httpSubscription = this.http.get<any[]>(API_URI + qString).pipe(
      take(1)
    ).subscribe(arr => {
      this._data.next(this.transformData(arr))

      //update _dataLength
      this._dataLength = this._dataLength + arr.length
      this._loading.next(false)

      // no more values, mark done
      if (!arr.length) {
        this._done.next(true)
      }
    })
  }

  private _accumulator(_data: BehaviorSubject<any[]>, parent?): Observable<any[]>{
    return _data.pipe(
      scan( (acc, val) => {
        return this.query.prepend ? val.concat(acc) : acc.concat(val)
      }, []),
      //shareReplay(1),
    )
  }
}
