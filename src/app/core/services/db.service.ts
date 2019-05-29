import { Injectable } from '@angular/core';
import { AngularFireDatabase } from '@angular/fire/database';

import { Observable } from 'rxjs'
import { shareReplay, map } from 'rxjs/operators';

import { Animal, Sire } from '../models/animal.model'
import { Birth, Mount, Death, Weaning } from '../models/events.model'

import * as moment from 'moment';

@Injectable({
  providedIn: 'root'
})
export class DbService {

  //cattle global variables
  private cattle: Observable<Animal[]>
  private sires: Observable<Sire[]>
  private births: Observable<Birth[]>
  private mounts: Observable<Mount[]>
  private deaths: Observable<Death[]>
  private weanings: Observable<Weaning[]>

  constructor (private db: AngularFireDatabase) {  }

  get cattle$(): Observable<Animal[]> {
    if(!this.cattle) {
      this.cattle = this.requestCattle().pipe(
        shareReplay(1)
      )
    }
    return this.cattle
  }

  get sires$(): Observable<Sire[]> {
    if(!this.sires) {
      this.sires = this.requestSires().pipe(
        shareReplay(1)
      )
    }
    return this.sires
  }

  get births$(): Observable<Birth[]> {
    if(!this.births) {
      this.births = this.requestBirths().pipe(
        shareReplay(1)
      )
    }
    return this.births
  }

  get mounts$(): Observable<Mount[]> {
    if(!this.mounts) {
      this.mounts = this.requestMounts().pipe(
        shareReplay(1)
      )
    }
    return this.mounts
  }

  get deaths$(): Observable<Death[]> {
    if(!this.deaths) {
      this.deaths = this.requestDeaths().pipe(
        shareReplay(1)
      )
    }
    return this.deaths
  }

  get weanings$(): Observable<Weaning[]> {
    if(!this.weanings) {
      this.weanings = this.requestWeanings().pipe(
        shareReplay(1)
      )
    }
    return this.weanings
  }

  initGlobaVariables():void{
    this.cattle = this.requestCattle().pipe(
      shareReplay(1)
    )
    this.sires = this.requestSires().pipe(
      shareReplay(1)
    )
    this.births = this.requestBirths().pipe(
      shareReplay(1)
    )
    this.mounts = this.requestMounts().pipe(
      shareReplay(1)
    )
    this.deaths = this.requestDeaths().pipe(
      shareReplay(1)
    )
    this.weanings = this.requestWeanings().pipe(
      shareReplay(1)
    )
  }

  destroyGlobaVariables():void{
    this.cattle = null
    this.sires = null
    this.births = null
    this.mounts = null
    this.deaths = null
    this.weanings = null
  }


  requestCattle():Observable<Animal[]>{
    return this.db.list<Animal>('cattle').valueChanges().pipe(
      map(cattle => {
        const cattleM = cattle
        cattleM.sort(
          (a,b) => {
            if(a.birth.date > b.birth.date) return 1;
            if(b.birth.date > a.birth.date) return -1;
          }
        ).map(animal => {
          let exitDate: undefined|string
          !animal.exit ? exitDate=undefined : exitDate=animal.exit.date
          return animal.age = this.calculateAge(animal.birth.date, exitDate)
        })
        return cattleM
      })
    )
  }

  requestSires(): Observable<Sire[]>{
    return this.db.list<Sire>('sires').valueChanges().pipe(
      map(
      sires => {
        return sires.sort(
          (a,b) => {
            if(a.id < b.id) return 1;
            if(b.id < a.id) return -1;
          }
        )}
      )
    )
  }

  requestBirths(): Observable<Birth[]>{
    return this.db.list<Birth>('births').valueChanges().pipe(
      map(
      sires => {
        return sires.sort(
          (a,b) => {
            if(a.id < b.id) return 1;
            if(b.id < a.id) return -1;
          }
        )}
      )
    )
  }

  requestMounts(): Observable<Mount[]>{
    return this.db.list<Mount>('mounts').valueChanges().pipe(
      map(
      sires => {
        return sires.sort(
          (a,b) => {
            if(a.id < b.id) return 1;
            if(b.id < a.id) return -1;
          }
        )}
      )
    )
  }

  requestDeaths(): Observable<Death[]>{
    return this.db.list<Death>('deaths').valueChanges().pipe(
      map(
      sires => {
        return sires.sort(
          (a,b) => {
            if(a.id < b.id) return 1;
            if(b.id < a.id) return -1;
          }
        )}
      )
    )
  }

  requestWeanings(): Observable<Weaning[]>{
    return this.db.list<Weaning>('weanings').valueChanges().pipe(
      map(
      sires => {
        return sires.sort(
          (a,b) => {
            if(a.id < b.id) return 1;
            if(b.id < a.id) return -1;
          }
        )}
      )
    )
  }

  //UPDATE
  updateAnimalById(id: string, value: Animal){
    this.db.list<Animal>('cattle').update(id, value)
  }

  updateDbByObject(obj: any){
    this.db.object("/").update(obj).then(
      res => console.log(res)
    ).catch(
      res => console.log(res)
    )
  }


  // UTILS


  calculateAge(birth:string, outDate?:string){
    if (!outDate) {
      return Math.round(moment().diff(birth, 'years', true)*100)/100
    } else {
      return Math.round(moment(outDate).diff(birth, 'years', true)*100)/100
    }
  }

}
