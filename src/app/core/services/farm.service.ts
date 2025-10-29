import { Injectable, Injector, runInInjectionContext } from '@angular/core';
import { Firestore, doc, updateDoc, docData, addDoc, collection, getDoc } from '@angular/fire/firestore'

import { Observable, BehaviorSubject, from } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

import { Farm } from '../models/farm.model'


@Injectable({
  providedIn: 'root'
})
export class FarmService {

  private _farms = new BehaviorSubject(undefined)
  private _activeFarm = new BehaviorSubject(undefined)
  private _visibleFarms = new BehaviorSubject(undefined)

  constructor(private afs: Firestore, private injector: Injector) { }

  get activeFarm(): Farm{
    return this._activeFarm.value
  }

  get activeFarm$(): Observable<Farm>{
    return this._activeFarm
  }

  setActiveFarm(farm: Farm){
    this._activeFarm.next(farm)
  }

  get farms(): Farm[]{
    return this._farms.value
  }

  get farms$(): Observable<Farm[]>{
    return this._farms
  }

  setFarms(farms: Farm[]){
    this._farms.next(farms)
  }

  get visibleFarms(): string[]{
    return this._visibleFarms.value
  }

  get visibleFarms$(): Observable<string[]>{
    return this._visibleFarms
  }

  setVisibleFarms(visibleFarms: string[]){
    this._visibleFarms.next(visibleFarms)
  }

  initializeFarms(farms: Farm[]){
    this.setActiveFarm(farms[0])
    this.setVisibleFarms(farms.map(farm => farm.uid))
    this.setFarms(farms)
  }

  getFarmByUid(uid: string): Observable<Farm>{
    // Ensure AngularFire APIs run inside Angular's injection context
    const ref = doc(this.afs, `properties/${uid}`);
    const live$ = runInInjectionContext(this.injector, () => docData(ref));
    const source$ = live$.pipe(
      catchError(err => {
        console.warn('[FarmService.getFarmByUid] Falling back to getDoc for uid', uid, err);
        return runInInjectionContext(this.injector, () => 
          from(getDoc(ref)).pipe(map((snap: any) => (snap.data() as any)))
        );
      })
    );
    return source$.pipe(
      map(curFarm => {
        const farmData = curFarm as Record<string, any> || {};
        return <Farm>{uid: uid, ...farmData};
      }),
      // Log errors to identify if this stream is the source of the Query/DocReference mismatch
      // (the error will still propagate to preserve existing behavior)
      catchError(err => {
        console.error('[FarmService.getFarmByUid] Firestore stream error for uid', uid, err);
        throw err;
      })
    )
  }

  updateFarm(farm: Farm): Promise<void>{
    return runInInjectionContext(this.injector, () => updateDoc(doc(this.afs, `properties/${farm.uid}`), {farm}))
  }

  async createFarm(data: { name: string; brand?: string; owner?: string }): Promise<string> {
    const colRef = collection(this.afs, 'properties');
    const docRef = await runInInjectionContext(this.injector, () => addDoc(colRef, {
      name: data.name,
      brand: data.brand || '',
      owner: data.owner || null,
      createdAt: Date.now()
    }));
    return docRef.id;
  }
}
