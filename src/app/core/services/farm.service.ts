import { Injectable } from '@angular/core';
import { Firestore, doc, updateDoc, docData, addDoc, collection } from '@angular/fire/firestore'
import { serverTimestamp } from 'firebase/firestore';

import { Observable, BehaviorSubject } from 'rxjs';
import { catchError, map } from 'rxjs/operators';

import { Farm } from '../models/farm.model'


@Injectable({
  providedIn: 'root'
})
export class FarmService {

  private _farms = new BehaviorSubject<Farm[] | null>(null)
  private _activeFarm = new BehaviorSubject<Farm | null>(null)
  private _visibleFarms = new BehaviorSubject<string[] | null>(null)

  constructor(private afs: Firestore) { }

  get activeFarm(): Farm | null{
    return this._activeFarm.value
  }

  get activeFarm$(): Observable<Farm | null>{
    return this._activeFarm.asObservable()
  }

  setActiveFarm(farm: Farm | null){
    this._activeFarm.next(farm)
  }

  get farms(): Farm[] | null{
    return this._farms.value
  }

  get farms$(): Observable<Farm[] | null>{
    return this._farms.asObservable()
  }

  setFarms(farms: Farm[]){
    this._farms.next(farms)
  }

  // If an override has been set via setVisibleFarms, use it;
  // otherwise derive from current farms list.
  get visibleFarms(): string[] | null{
    const override = this._visibleFarms.value
    if (override) return override
    const farms = this._farms.value
    return farms ? farms.map(f => f.uid) : null
  }

  get visibleFarms$(): Observable<string[] | null>{
    return this._visibleFarms.asObservable().pipe(
      map(override => {
        if (override) return override
        const farms = this._farms.value
        return farms ? farms.map(f => f.uid) : null
      })
    )
  }

  setVisibleFarms(visibleFarms: string[] | null){
    this._visibleFarms.next(visibleFarms)
  }

  initializeFarms(farms: Farm[]){
    this.setFarms(farms)
    this.setActiveFarm(farms.length ? farms[0] : null)
    // visibleFarms will derive from farms by default unless explicitly overridden
  }

  getFarmByUid(uid: string): Observable<Farm>{
    const ref = doc(this.afs, 'properties', uid);
    return docData(ref, { idField: 'uid' }).pipe(
      map(curFarm => {
        const farmData = (curFarm as Record<string, any>) || {};
        return { uid, ...farmData } as Farm;
      }),
      catchError(err => {
        console.error('[FarmService.getFarmByUid] Firestore stream error for uid', uid, err);
        throw err;
      })
    )
  }

  updateFarm(farm: Farm): Promise<void>{
    const { uid, ...data } = farm as any;
    return updateDoc(doc(this.afs, 'properties', uid), data)
  }

  async createFarm(data: { name: string; brand?: string; owner?: string }): Promise<string> {
    const colRef = collection(this.afs, 'properties');
    const docRef = await addDoc(colRef, {
      name: data.name,
      brand: data.brand || '',
      owner: data.owner || null,
      createdAt: serverTimestamp()
    });
    return docRef.id;
  }
}
