import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs'
import { map } from 'rxjs/operators'
import * as moment from 'moment';

import { FarmService } from 'src/app/core/services/farm.service';

import { BasicEvent, Mount } from 'src/app/core/models/events.model'
import { Animal } from 'src/app/core/models/animal.model'

import { API_URI } from 'src/environments/environment'

@Injectable({
  providedIn: 'root'
})
export class EventDetailService {

  private _initialData: any =
  {
    type: 'INS',
    date: moment().format('YYYY-MM-DD'),
    property: this.farmService.activeFarm.uid,
  }
  private queryProperties = this.farmService.visibleFarms.join(',')

  constructor(private http: HttpClient,
              private farmService: FarmService) { }

  set initialData(data: any){
    this._initialData = {...this._initialData, ...data}
  }

  getEvent(eventList: string, id: string): Observable<any>{
    if(id === 'new') return of(this._initialData)
    return this.http.get(`${API_URI}${eventList}/${id}?properties=${this.queryProperties}&populate=calving&populate=mount`)
  }

  getNav(eventList: string, id: string): Observable<any>{
    if(id === 'new') return of({})
    return this.http.get(`${API_URI}${eventList}/${id}/nav?properties=${this.queryProperties}`)
  }

  updateEvent(eventList: string, event: BasicEvent): Observable<any>{
    return this.http.put(`${API_URI}${eventList}/${event._id}`, event)
  }

  createEvent(eventList: string, event: BasicEvent): Observable<any>{
    return this.http.post(`${API_URI}${eventList}`, event)
  }

  deleteEvent(eventList: string, event: BasicEvent): Observable<any>{
    return this.http.delete(`${API_URI}${eventList}/${event._id}`)
  }

  getAllDams(): Observable<Animal[]>{
    return this.http.get<Animal[]>(`${API_URI}autocomplete/dams?properties=${this.queryProperties}`)
  }

  getFilteredDams(filter: string, date: string): Observable<Animal[]>{
    if(filter === '') return of([])
    return this.http.get<Animal[]>(`${API_URI}autocomplete/dams?properties=${this.queryProperties}&filter=${filter}&date=${date}`)
  }

  getFilteredCows(filter: string, date: string): Observable<Animal[]>{
    if(filter === '') return of([])
    return this.http.get<Animal[]>(`${API_URI}autocomplete/cows?properties=${this.queryProperties}&filter=${filter}&date=${date}`)
  }

  getFilteredActive(filter: string): Observable<Animal[]>{
    if(filter === '') return of([])
    return this.http.get<Animal[]>(`${API_URI}autocomplete/actives?properties=${this.queryProperties}&filter=${filter}`)
  }

  getAllSires(): Observable<Animal[]>{
    return this.http.get<Animal[]>(`${API_URI}autocomplete/sires?properties=${this.queryProperties}`)
  }

  getFilteredSires(filter: string, date: string): Observable<Animal[]>{
    if(filter === '') return of([])
    return this.http.get<Animal[]>(`${API_URI}autocomplete/sires?properties=${this.queryProperties}&filter=${filter}&date=${date}`)
  }

  getAnimalById(id: string): Observable<Animal>{
    return this.http.get<Animal>(`${API_URI}/cattle/${id}?properties=${this.queryProperties}`).pipe(
    )
  }

  getAllMountsByDam(damId: string): Observable<Mount[]>{
    return this.http.get<any[]>(`${API_URI}cattle/${damId}/events?properties=${this.queryProperties}`).pipe(
      map(events => {
        return events.filter(event => event.event === 'mountDam').sort((a,b) => -a.date.localeCompare(b.date))
      })
    )
  }

  protected calculateAge(birth:string, outDate?:string){
    if (!outDate) {
      return Math.round(moment().diff(birth, 'years', true)*10)/10
    } else {
      return Math.round(moment(outDate).diff(birth, 'years', true)*10)/10
    }
  }

}
