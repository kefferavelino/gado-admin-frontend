import { Injectable } from '@angular/core';

import { Animal, Sire } from '../../shared/models/animal.model';
import { AngularFireDatabase } from '@angular/fire/database';
import { Observable, Subscription } from 'rxjs'

@Injectable({
  providedIn: 'root'
})
export class CattleService {

  //cattle global variables
  cattle$: Observable<Animal[]>;
  cattle: Animal[];
  cattleSubscription: Subscription

  constructor (private db: AngularFireDatabase) {  }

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
    return this.db.list<Animal>('cattle').valueChanges()
  }

  getCattleActive():Observable<Animal[]>{
    return this.db.list<Animal>('cattle', ref => ref.orderByChild('active').equalTo(true))
      .valueChanges()
  }
}
