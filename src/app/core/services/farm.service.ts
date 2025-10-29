import { Injectable } from '@angular/core';
import { Firestore, doc, updateDoc, docData, addDoc, collection, getDoc } from '@angular/fire/firestore'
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

  get activeFarm(): Farm{
    return this._activeFarm.value as Farm
  }

  get activeFarm$(): Observable<Farm | null>{
    return this._activeFarm.asObservable()
  }

  setActiveFarm(farm: Farm){
    this._activeFarm.next(farm)
  }

  get farms(): Farm[]{
    return this._farms.value as Farm[]
  }

  get farms$(): Observable<Farm[] | null>{
    return this._farms.asObservable()
  }

  setFarms(farms: Farm[]){
    this._farms.next(farms)
  }

  get visibleFarms(): string[]{
    return this._visibleFarms.value as string[]
  }

  get visibleFarms$(): Observable<string[] | null>{
    return this._visibleFarms.asObservable()
  }

  setVisibleFarms(visibleFarms: string[]){
    this._visibleFarms.next(visibleFarms)
  }

  initializeFarms(farms: Farm[]){
    this.setFarms(farms)
    this.setActiveFarm(farms.length ? farms[0] : null as any)
    this.setVisibleFarms(farms.map(farm => farm.uid))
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
