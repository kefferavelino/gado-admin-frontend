import { Injectable } from '@angular/core';

import { Observable, Subject } from 'rxjs'
import { HttpClient  } from '@angular/common/http';

import { Animal, Sire } from '../models/animal.model'
import { Birth, Mount, Death } from '../models/events.model'

@Injectable({
  providedIn: 'root'
})
export class DbService {

  //cattle global variables
  cattle$: Subject<Animal[]> = new Subject<Animal[]>()
  sires$: Subject<Sire[]> = new Subject<Sire[]>()
  births$: Subject<Birth[]> = new Subject<Birth[]>()
  mounts$: Subject<Mount[]> = new Subject<Mount[]>()
  deaths$: Subject<Death[]> = new Subject<Death[]>()

  constructor (private http: HttpClient) { }

  initGlobaVariables():void{
    this.getCattleAll().subscribe(this.cattle$)
    this.getSireAll().subscribe(this.sires$)
    this.getBirthsAll().subscribe(this.births$)
    this.getMountsAll().subscribe(this.mounts$)
    this.getDeathsAll().subscribe(this.deaths$)
  }

  destroyGlobaVariables():void{
    this.cattle$ = undefined
    this.sires$ = undefined
    this.births$ = undefined
    this.mounts$ = undefined
    this.deaths$ = undefined
  }


  getCattleAll():Observable<Animal[]>{
    return this.http.get<Animal[]>('http://localhost:3000/cattle')
  }

  getCattleActive():Observable<Animal[]>{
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

  getDeathsAll(): Observable<Death[]>{
    return this.http.get<Death[]>('http://localhost:3000/deaths')
  }


}
