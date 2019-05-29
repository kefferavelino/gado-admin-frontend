import { Injectable } from '@angular/core';

import { Observable, combineLatest } from 'rxjs'
import { map } from 'rxjs/operators';

import { BasicAnimal, Animal, Sire } from '../models/animal.model'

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

  get cattleAllBasic$(): Observable<Animal[]> {
    return this.db.sires$.pipe(
      map(animal => {
        return animal.map(({id, handlingId, breed, name}) => {
          return <Animal>{id, handlingId, breed, name}
        })
      })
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

  get siresHome$(): Observable<Animal[]> {
    return this.cattleAll$.pipe(
      map(cattle => cattle.filter(animal => animal.sex === 'M' && animal.category === 'REP'))
    )
  }

  get siresAll$(): Observable<(Sire|Animal)[]> {
    return combineLatest(this.siresHome$, this.siresExternal$).pipe(
      map(([siresHome$, siresExternal$]) => [...siresHome$, ...siresExternal$])
    )
  }

  get siresAllBasic$(): Observable<(Sire)[]> {
    return combineLatest(this.siresHome$, this.siresExternal$).pipe(
      map(([siresHome$, siresExternal$]) => {
        return [...siresHome$, ...siresExternal$].map(
          ({id, handlingId, breed, name}) => {
            return <Sire>{id, handlingId, breed, name}
          })
        })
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
