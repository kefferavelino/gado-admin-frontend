import { Injectable } from '@angular/core';
import { UserService } from 'src/app/core/services/user.service';
import { AngularFireStorage } from '@angular/fire/storage';
import { AngularFirestore } from '@angular/fire/firestore';

import { Observable, BehaviorSubject } from 'rxjs';
import { map, mergeMap, first } from 'rxjs/operators';

import { User } from '../models/user.model'
import { Farm } from '../models/farm.model'


@Injectable({
  providedIn: 'root'
})
export class FarmService {

  private _farms = new BehaviorSubject(undefined)
  private _activeFarm = new BehaviorSubject(undefined)

  constructor(private user: UserService,
              private afs: AngularFirestore,
              private storage: AngularFireStorage) { }

  get activeFarm(): Farm{
    return this._activeFarm.value
  }

  setActiveFarm(farm: Farm){
    this._activeFarm.next(farm)
  }

  get farms(): Farm[]{
    return this._farms.value
  }

  setFarms(farms: Farm[]){
    this._farms.next(farms)
  }

  initializeFarms(farms){
    this.setActiveFarm(farms[0])
    this.setFarms(farms)
  }

  getFarmByUid(uid: string): Observable<Farm>{
    return this.afs.doc<Farm>(`properties/${uid}`).valueChanges().pipe(
      map(curFarm => {return {uid: uid, ...curFarm}})
    )
  }
}
