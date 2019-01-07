import { Injectable } from '@angular/core';

import * as moment from 'moment';

import { AngularFireDatabase } from '@angular/fire/database';
import { Observable, Subscription } from 'rxjs'
import { HttpClient  } from '@angular/common/http';

import { Animal, Sire } from '../../shared/models/animal.model'
import { Birth, Mount } from '../../shared/models/events.model'

@Injectable({
  providedIn: 'root'
})
export class CattleService {

  //cattle global variables
  cattle$: Observable<Animal[]>
  sires$: Observable<Sire[]>
  births$: Observable<Birth[]>
  mounts$: Observable<Mount[]>

  cattle: Animal[]
  sires: Sire[]
  births: Birth[]
  mounts: Mount[]

  cattleSubscription: Subscription
  siresSubscription: Subscription
  birthsSubscription: Subscription
  mountsSubscription: Subscription

  constructor (private db: AngularFireDatabase,
              private http: HttpClient) {  }

  initGlobaVariables():void{

    if(this.cattleSubscription !== undefined) this.cattleSubscription.unsubscribe()
    if(this.siresSubscription !== undefined) this.siresSubscription.unsubscribe()
    if(this.birthsSubscription !== undefined) this.birthsSubscription.unsubscribe()
    if(this.mountsSubscription !== undefined) this.mountsSubscription.unsubscribe()

    this.cattle$ = this.getCattleAll()
    this.sires$ = this.getSireAll()
    this.births$ = this.getBirthsAll()
    this.mounts$ = this.getMountsAll()


    this.birthsSubscription = this.births$.subscribe(births => this.births = births)
    this.cattleSubscription = this.cattle$.subscribe(cattle => {
        this.cattle = cattle
        this.cattle.map(animal=>{
          animal.age = this.calculateAge(animal.birth, animal.active, animal.out)
        })
      })

    this.siresSubscription = this.sires$.subscribe(sires => this.sires = sires)
    this.mountsSubscription = this.mounts$.subscribe(mounts => this.mounts = mounts)
  }

  destroyGlobaVariables():void{
    this.cattle$ = undefined
    this.cattleSubscription.unsubscribe()
  }

  getCattleAll():Observable<Animal[]>{
    //return this.db.list<Animal>('cattle').valueChanges()
    return this.http.get<Animal[]>('http://localhost:3000/cattle')
  }

  getCattleActive():Observable<Animal[]>{
    //return this.db.list<Animal>('cattle', ref => ref.orderByChild('active').equalTo(true))
    //  .valueChanges()
    return this.http.get<Animal[]>('http://localhost:3000/cattle?active=true')
  }

  getSireAll(): Observable<Sire[]>{
    return this.http.get<Sire[]>('http://localhost:3000/sires')
  }

  getBirthsAll(): Observable<Birth[]>{
    return this.http.get<Birth[]>('http://localhost:3000/births')
  }

  getMountsAll(): Observable<Mount[]>{
    return this.http.get<Mount[]>('http://localhost:3000/mounts')
  }

  calculateAge(birth:string, active:boolean, outDate?:string){
    if (active) {
      return moment().diff(birth, 'years', true).toFixed(1)
    } else {
      return moment(outDate).diff(birth, 'years', true).toFixed(1)
    }
  }
}
