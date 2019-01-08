import { Injectable } from '@angular/core';

import { Animal, Sire } from '../../shared/models/animal.model'
import { AngularFirestore } from '@angular/fire/firestore';
import { Observable, Subscription } from 'rxjs'


@Injectable({
  providedIn: 'root'
})
export class CattleService {

  //cattle global variables
  cattle$: Observable<Animal[]>;
  cattle: Animal[];
  cattleSubscription: Subscription

  constructor (private db: AngularFirestore) {  }

  initGlobaVariables():void{

    if(this.cattleSubscription !== undefined) this.cattleSubscription.unsubscribe()

    this.cattle$ = this.getCattleActive()
    this.cattleSubscription = this.cattle$.subscribe(cattle => this.cattle = cattle)
  }

  destroyGlobaVariables():void{
    this.cattle$ = undefined
    this.cattleSubscription.unsubscribe()
  }

  getCattleAll():Observable<Animal[]>{
    return this.db.collection<Animal>('/cattle').valueChanges()
  }

  getCattleActive():Observable<Animal[]>{
    return this.db.collection<Animal>('/cattle', ref => ref.where('active', '==', true)).valueChanges()
  }
}
