import { Injectable } from '@angular/core';

import { Observable, combineLatest } from 'rxjs'
import { map } from 'rxjs/operators';

import { Birth, Mount, Death } from '../models/events.model'

import { DbService } from './db.service'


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

}
