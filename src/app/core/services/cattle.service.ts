import { Injectable } from '@angular/core';

import * as moment from 'moment';

import { Observable, forkJoin } from 'rxjs'
import { map } from 'rxjs/operators';

import { Animal, Sire } from '../models/animal.model'
import { Birth, Mount, Death } from '../models/events.model'

import { DbService } from './db.service'

@Injectable({
  providedIn: 'root'
})
export class CattleService {

  constructor (private db: DbService) {  }

  //cattle data
  get cattleActive$(): Observable<Animal[]> {
    return this.db.cattle$.pipe(
      map(cattle => cattle.filter(animal => animal.active == true))
    )
  }

  get cattleAll$(): Observable<Animal[]> {
    return this.db.cattle$
  }

  get damsActive$(): Observable<Animal[]> {
    return this.cattleActive$.pipe(
      map(cattle => cattle.filter(animal => animal.sex === 'F' && animal.firstMount !== null && animal.active))
    )
  }

  get damsAll$(): Observable<Animal[]> {
    return this.cattleAll$.pipe(
      map(cattle => cattle.filter(animal => animal.sex === 'F' && animal.firstMount !== null))
    )
  }

  get siresExternal$(): Observable<Sire[]> {
    return this.db.sires$
  }

  get siresHome$(): Observable<Sire[]> {
    return this.cattleAll$.pipe(
      map(cattle => <Sire[]>cattle.filter(animal => animal.sex === 'M' && animal.category === 'REP'))
    )
  }

  get siresAll$(): Observable<Sire[]> {
    console.log('siresAll$ call')
    return forkJoin(this.siresHome$, this.siresExternal$).pipe(
      map(([siresHome$, siresExternal$]) => <Sire[]>[...siresHome$, ...siresExternal$])
    )
  }


  getSireById$(id: string): Observable<Sire> {
    return this.siresAll$.pipe(
      map(sires => sires.filter(sire => sire.id == id))
    )[0]
  }

  getAnimalById$(id: string): Observable<Animal> {
    return this.cattleAll$.pipe(
      map(cattle => cattle.filter(animal => animal.id == id))
    )[0]
  }









}
