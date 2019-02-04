import { Injectable } from '@angular/core';

import { Observable, ReplaySubject } from 'rxjs'
import { HttpClient  } from '@angular/common/http';

import { Animal, Sire } from '../models/animal.model'
import { Birth, Mount, Death } from '../models/events.model'

@Injectable({
  providedIn: 'root'
})
export class DbService {
  private cattleSubject$:ReplaySubject<Animal[]> = new ReplaySubject<Animal[]>(1)
  private siresSubject$:ReplaySubject<Sire[]> =  new ReplaySubject<Sire[]>(1)
  private birthsSubject$:ReplaySubject<Birth[]> = new ReplaySubject<Birth[]>(1)
  private mountsSubject$:ReplaySubject<Mount[]> = new ReplaySubject<Mount[]>(1)
  private deathsSubject$:ReplaySubject<Death[]> = new ReplaySubject<Death[]>(1)

  //cattle global variables
  cattle$: Observable<Animal[]> = this.cattleSubject$.asObservable()
  sires$: Observable<Sire[]> = this.siresSubject$.asObservable()
  births$: Observable<Birth[]> = this.birthsSubject$.asObservable()
  mounts$: Observable<Mount[]> = this.mountsSubject$.asObservable()
  deaths$: Observable<Death[]> = this.deathsSubject$.asObservable()


  constructor (private http: HttpClient) { }

  initGlobaVariables():void{
    this.getCattleAll().subscribe(res => this.cattleSubject$.next(res))
    this.getSireAll().subscribe(res => this.siresSubject$.next(res))
    this.getBirthsAll().subscribe(res => this.birthsSubject$.next(res))
    this.getMountsAll().subscribe(res => this.mountsSubject$.next(res))
    this.getDeathsAll().subscribe(res => this.deathsSubject$.next(res))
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
