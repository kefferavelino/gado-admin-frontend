import { Injectable } from '@angular/core';

import { Observable, combineLatest } from 'rxjs'
import { map } from 'rxjs/operators';

import { Birth, Mount, Death, Weaning } from '../models/events.model'

import { DbService } from './db.service'

import * as moment from 'moment'


@Injectable({
  providedIn: 'root'
})
export class EventsService {

  constructor (private db: DbService) {  }

  get births$(): Observable<Birth[]>{
    return this.db.births$
  }

  birthsByDam$(damId: string): Observable<Birth[]>{
    return this.births$.pipe(
      map(births => births.filter(birth => birth.dam && birth.dam.id == damId))
    )
  }

  birthsById$(id: string): Observable<Birth[]>{
    return this.births$.pipe(
      map(births => births.filter(birth => birth.calf && birth.calf.id == id))
    )
  }

  get mounts$(): Observable<Mount[]>{
    return this.db.mounts$
  }

  eventsByDam$(damId: string): Observable<(Mount|Birth)[]>{
    return combineLatest(this.mountsByDam$(damId), this.birthsByDam$(damId)).pipe(
      map(([mountsByDam$, birthsByDam$]) => [...mountsByDam$, ...birthsByDam$])
    )
  }

  mountsByDam$(damId: string): Observable<Mount[]>{
    return this.mounts$.pipe(
      map(mounts => mounts.filter(mount => mount.dam && mount.dam.id == damId))
    )
  }



  get deaths$(): Observable<Death[]>{
    return this.db.deaths$
  }

  deathsById$(id: string): Observable<Death[]>{
    return this.deaths$.pipe(
      map(deaths => deaths.filter(death => death.dead.id == id))
    )
  }

  get weanings$(): Observable<Weaning[]>{
    return this.db.weanings$
  }

  weaningsById$(id: string): Observable<Weaning[]>{
    return this.weanings$.pipe(
      map(weanings => weanings.filter(weaning => weaning.calf.id == id))
    )
  }

  get allEvents$(): Observable<any[]>{
    return combineLatest(this.births$, this.mounts$, this.deaths$, this.weanings$).pipe(
      map(([births, mounts, deaths, weanings]) => [...births, ...mounts, ...deaths, ...weanings].sort(
        ((a,b) => moment(a.date).toDate().getTime() - moment(b.date).toDate().getTime())
      ))
    )
  }

  eventsByChildId$(id: string): Observable<any[]>{
    return this.allEvents$.pipe(
      map(events => events.filter(event => {
        let included = false
        for(let key in event){
          if (event[key].id && event[key].id === id) included = true
        }
        return included
      }))
    )
  }

}
