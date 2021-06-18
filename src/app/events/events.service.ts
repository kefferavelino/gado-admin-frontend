import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs'
import { map } from 'rxjs/operators'
import * as moment from 'moment';

import { PaginatorService } from '../core/services/paginator.service'
import { FarmService } from 'src/app/core/services/farm.service';

import { BasicEvent, Mount } from 'src/app/core/models/events.model'
import { Animal } from 'src/app/core/models/animal.model'

import { API_URI } from 'src/environments/environment'

@Injectable({
  providedIn: 'root'
})
export class EventsService extends PaginatorService{

  constructor(protected http: HttpClient,
              protected farmService: FarmService) {
    super(http, farmService)
  }

  private _initialData: any =
  {
    property: this.farmService.activeFarm.uid,
  }

  //fetch paginated data from server - to be used for lists
  init(path: string, field: string, opts?: any){
    super.init(path, field, opts)
  }

  transformData(data: any): any{
    data.map((value: any) => {
      value.age = Math.round(value.age*100)/100
    })
    return data
  }

  //API bridge - used to CRUD operations
  set initialData(data: any){
    this._initialData = {...this._initialData, ...data}
  }

  getEvent(eventList: string, id: string): Observable<any>{
    if(id === 'new') return of(this._initialData)
    console.log(eventList)
    return this.http.get(`${API_URI}${eventList}/${id}?populate=calving&populate=mount`)
  }

  // getNav(eventList: string, id: string): Observable<any>{
  //   if(id === 'new') return of({})
  //   return this.http.get(`${API_URI}${eventList}/${id}/nav`)
  // }

  updateEvent(eventList: string, event: BasicEvent): Observable<any>{
    return this.http.put(`${API_URI}${eventList}/${event._id}`, event)
  }

  createEvent(eventList: string, event: BasicEvent): Observable<any>{
    return this.http.post(`${API_URI}${eventList}`, event)
  }

  addMultipleEvents(eventList: string, events: BasicEvent[]): Observable<Animal>[]{
    return events.map( event => this.createEvent(eventList, event) )
  }

  deleteEvent(eventList: string, event: BasicEvent): Observable<any>{
    return this.http.delete(`${API_URI}${eventList}/${event._id}`)
  }

  deleteMultipleEvents(eventList: string, events: BasicEvent[]): Observable<any>[]{
    return events.map( event => this.deleteEvent(eventList, event) )
  }

  getAllDams(): Observable<Animal[]>{
    return this.http.get<Animal[]>(`${API_URI}autocomplete/dams`)
  }

  getFilteredDams(filter: string, date: string): Observable<Animal[]>{
    if(filter === '') return of([])
    return this.http.get<Animal[]>(`${API_URI}autocomplete/dams?filter=${filter}&date=${date}`)
  }

  getFilteredCows(filter: string, date: string): Observable<Animal[]>{
    if(filter === '') return of([])
    return this.http.get<Animal[]>(`${API_URI}autocomplete/cows?filter=${filter}&date=${date}`)
  }

  getFilteredActive(filter: string): Observable<Animal[]>{
    if(filter === '') return of([])
    return this.http.get<Animal[]>(`${API_URI}autocomplete/actives?filter=${filter}`)
  }

  getAllSires(): Observable<Animal[]>{
    return this.http.get<Animal[]>(`${API_URI}autocomplete/sires`)
  }

  getFilteredSires(filter: string, date: string): Observable<Animal[]>{
    if(filter === '') return of([])
    return this.http.get<Animal[]>(`${API_URI}autocomplete/sires?filter=${filter}&date=${date}`)
  }

  getAnimalById(id: string): Observable<Animal>{
    return this.http.get<Animal>(`${API_URI}/cattle/${id}`).pipe(
    )
  }

  getAllMountsByDam(damId: string): Observable<Mount[]>{
    return this.http.get<any[]>(`${API_URI}cattle/${damId}/events`).pipe(
      map(events => {
        return events.filter(event => event.event === 'mountDam').sort((a,b) => -a.date.localeCompare(b.date))
      })
    )
  }

  protected calculateAge(birth:string, outDate?:string){
      return Math.round(moment(outDate).diff(birth, 'years', true)*10)/10
  }

}
