import { Injectable } from '@angular/core';

import * as moment from 'moment';

import { Observable } from 'rxjs'
import { combineLatest, map, shareReplay } from 'rxjs/operators';

import { Animal, Dam, Sire } from '../models/animal.model'
import { Birth, Mount, Death } from '../models/events.model'

import { DbService } from './db.service'

@Injectable({
  providedIn: 'root'
})
export class CattleStatsService {

  constructor (private db: DbService) {  }

  //cattle data
  cattle$(date: string): Observable<Animal[]> {
    // console.log('cattle$')
    return this.db.cattle$.pipe(
      map(cattle => cattle.filter(animal => (animal.exit == null || moment(animal.exit.date).isAfter(date)) && moment(animal.entry.date).isBefore(date)))
    )
  }

  adultCattle$(date: string): Observable<Animal[]> {
    // console.log('adultCattle$')
    return this.cattle$(date).pipe(
      map(cattle => cattle.filter(animal => moment(animal.weaning).isBefore(date) && animal.weaning !== null))
    )
  }


  calves$(date: string): Observable<Animal[]> {
    // console.log('calves$')
    return this.cattle$(date).pipe(
      map(cattle => cattle.filter(animal => moment(animal.weaning).isAfter(date) || animal.weaning == null))
    )
  }


  dams$(date: string): Observable<Animal[]> {
    // console.log('dams$')
    return this.cattle$(date).pipe(
      map(cattle => cattle.filter(animal => animal.sex === 'F' && animal.firstMount !== null && moment(animal.firstMount).isBefore(date)))
    )
  }


  damsCalved$(date: string): Observable<Animal[]> {
    // console.log('damsCalved$')
    return this.cattle$(date).pipe(
      map(cattle => cattle.filter((animal) => animal.sex === 'F' && animal.countBirth > 0 && moment(animal.firstMount).isBefore(date)))
    )
  }

  ableDams$(date: string, age:number): Observable<Animal[]> {
    // console.log('ableDams$')
    return this.cattle$(date).pipe(
      map(cattle => cattle.filter(animal => animal.sex === 'F' && moment().diff(animal.birth.date, 'months', true) >= age))
    )
  }

  //insemination data
  inseminations$ (finalDate:string, initialDate?:string):Observable<Mount[]> {
    if (!initialDate) initialDate = moment(finalDate).subtract(1, 'year').format('YYYY-MM-DD')

    return this.db.mounts$.pipe(
      map(mounts => mounts.filter(mount => moment(mount.date).isBetween(initialDate, finalDate) && mount.type == 'INS'))
    )
  }

  inseminationsEffective$ (finalDate:string, initialDate?:string):Observable<Mount[]> {
    if (!initialDate) initialDate = moment(finalDate).subtract(1, 'year').format('YYYY-MM-DD')

    return this.inseminations$(finalDate).pipe(
      map(mounts => mounts.filter(mount => mount.confirmed == true))
    )
  }

  inseminatedCows$ (finalDate:string, initialDate?:string):Observable<Animal[]> {
    if (!initialDate) initialDate = moment(finalDate).subtract(1, 'year').format('YYYY-MM-DD')

    return this.db.cattle$.pipe(
      combineLatest(this.inseminations$(finalDate, initialDate)),
      map(([cattle, mounts]) => {
        return cattle.filter(animal => mounts.find(({dam}) => animal.id === dam.id) && true)
      })
    )
  }

  //births
  births$ (finalDate:string, initialDate?:string): Observable<Birth[]> {
    if (!initialDate) initialDate = moment(finalDate).subtract(1, 'year').format('YYYY-MM-DD')

    return this.db.births$.pipe(
      map(births => births.filter(birth => moment(birth.date).isBetween(initialDate, finalDate)))
    )
  }

  birthsByDam$(dam: Animal, date: string): Observable<Birth[]>{
    return this.db.births$.pipe(
      map(births => {
        return births.filter(birth => {
          return (birth.dam.id == dam.id && moment(birth.date).isBefore(date))
        }).sort((birth1, birth2) => {
          return moment(birth1.date).isBefore(birth2.date) ? 1 : -1
        })
      })
    )
  }

  //deaths
  deaths$ (finalDate:string, initialDate?:string): Observable<Death[]> {
    if (!initialDate) initialDate = moment(finalDate).subtract(1, 'year').format('YYYY-MM-DD')

    return this.db.deaths$.pipe(
      map(deaths => deaths.filter(death => moment(death.date).isBetween(initialDate, finalDate)))
    )
  }

  deathsCalves$ (finalDate:string, initialDate?:string): Observable<Animal[]> {
    if (!initialDate) initialDate = moment(finalDate).subtract(1, 'year').format('YYYY-MM-DD')

    return this.db.cattle$.pipe(
      combineLatest(this.deaths$(finalDate, initialDate)),
      map(([cattle, deaths]) => {
        return cattle.filter(animal => deaths.find(({dead}) => animal.id === dead.id) && animal.weaning==null)
      })
    )
  }

  deathsAdults$ (finalDate:string, initialDate?:string): Observable<Animal[]> {
    if (!initialDate) initialDate = moment(finalDate).subtract(1, 'year').format('YYYY-MM-DD')

    return this.db.cattle$.pipe(
      combineLatest(this.deaths$(finalDate, initialDate)),
      map(([cattle, deaths]) => {
        return cattle.filter(animal => deaths.find(({dead}) => animal.id === dead.id) && animal.weaning!==null)
      })
    )
  }

  //indicators
  inseminationEffectivenessRate$ (finalDate: string, initialDate?: string): Observable<number> {
    if (!initialDate) initialDate = moment(finalDate).subtract(1, 'year').format('YYYY-MM-DD')

    return this.inseminations$(finalDate, initialDate).pipe(
      combineLatest(this.inseminationsEffective$(finalDate, initialDate)),
      map(([ins, insEff]) => {
        return insEff.length/ins.length
      })
    )
  }

  pregnancyEffectivenessRate$ (finalDate: string, initialDate?: string): Observable<number> {
    if (!initialDate) initialDate = moment(finalDate).subtract(1, 'year').format('YYYY-MM-DD')

    return this.inseminationsEffective$(finalDate, initialDate).pipe(
      combineLatest(this.dams$(initialDate)),
      map(([insEff, dams]) => {
        return insEff.length/dams.length
      })
    )
  }

  serviceRate$ (finalDate: string, initialDate?: string): Observable<number> {
    if (!initialDate) initialDate = moment(finalDate).subtract(1, 'year').format('YYYY-MM-DD')

    return this.inseminations$(finalDate, initialDate).pipe(
      combineLatest(this.dams$(initialDate)),
      map(([ins, dams]) => {
        return ins.length/dams.length
      })
    )
  }

  shotPerDam$ (finalDate: string, initialDate?: string): Observable<number> {
    if (!initialDate) initialDate = moment(finalDate).subtract(1, 'year').format('YYYY-MM-DD')

    return this.inseminations$(finalDate, initialDate).pipe(
      combineLatest(this.inseminatedCows$(finalDate, initialDate)),
      map(([ins, dams]) => {
        return ins.length/dams.length
      })
    )
  }

  calvingRate$ (finalDate: string, initialDate?: string): Observable<number> {
    if (!initialDate) initialDate = moment(finalDate).subtract(1, 'year').format('YYYY-MM-DD')

    let initialInsDate: string = moment(initialDate).subtract(300, 'days').format('YYYY-MM-DD')
    let finalInsDate: string = moment(finalDate).subtract(250, 'days').format('YYYY-MM-DD')

    return this.births$(finalDate, initialDate).pipe(
      combineLatest(this.ableDams$(initialInsDate, 2.5)),
      map(([ins, dams]) => {
        return ins.length/dams.length
      })
    )
  }

  deathRate$(finalDate: string, initialDate?: string): Observable<number> {
    if (!initialDate) initialDate = moment(finalDate).subtract(1, 'year').format('YYYY-MM-DD')

    return this.cattle$(initialDate).pipe(
      combineLatest(this.deaths$(finalDate, initialDate)),
      map(([cattle, deaths]) => {
        return deaths.length/cattle.length
      })
    )
  }

  calfDeathsRate$(finalDate: string, initialDate?: string): Observable<number> {
    if (!initialDate) initialDate = moment(finalDate).subtract(1, 'year').format('YYYY-MM-DD')

    return this.births$(finalDate).pipe(
      combineLatest(this.deathsCalves$(finalDate, initialDate)),
      map(([births, deaths]) => {
        return deaths.length/births.length
      })
    )
  }

  //dams performance
  calvingIntervalAverage$(date: string): Observable<number> {
    return this.damsCalved$(date).pipe(
      combineLatest(this.db.births$),
      map(([damsCalved, births]) => {
        let damsCalvedMoreThanOnce = damsCalved.filter(dam => this.countBirth(dam, births, date) > 1)
        return damsCalvedMoreThanOnce.reduce((total, dam) => (total + this.calvingInterval(dam.firstBirth, this.lastBirth(dam, births, date), this.countBirth(dam, births, date))), 0)/damsCalvedMoreThanOnce.length
      })
    )
  }

  firstCalvingAgeAverage$(date: string): Observable<number> {
    return this.damsCalved$(date).pipe(
      map(damsCalved => {
        return damsCalved.reduce((total, dam) => (total + this.firstCalvingAge(dam)), 0)/damsCalved.length
      })
    )
  }

  //helpers
  firstCalvingAge(dam: Animal): number {
    return (moment(dam.firstBirth).diff(dam.birth.date, "years"))
  }

  birthsByDamArray(dam: Animal, births: Birth[], date: string): Birth[] {
    return births.filter(birth => {
      return birth.dam.id == dam.id && moment(birth.date).isBefore(date)
    }).sort((birth1, birth2) => {
      return moment(birth1.date).isBefore(birth2.date) ? 1 : -1
    })
  }

  lastBirth(dam: Animal, births: Birth[], date: string): string {
    return this.birthsByDamArray(dam, births, date)[0].date
  }

  countBirth(dam: Animal, births: Birth[], date: string): number {
    return this.birthsByDamArray(dam, births, date).length
  }

  calvingInterval(firstBirth: string, lastBirth: string, birthCount: number) {
    return moment(lastBirth).diff(firstBirth, 'months') / (birthCount - 1)
  }

  calculateAge(birth:string, outDate?:string){
    if (!outDate) {
      return moment().diff(birth, 'years', true).toFixed(1)
    } else {
      return moment(outDate).diff(birth, 'years', true).toFixed(1)
    }
  }

}
