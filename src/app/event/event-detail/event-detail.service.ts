import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';

import { Observable, of } from 'rxjs'
import { map } from 'rxjs/operators'
import { BasicEvent, Mount } from 'src/app/core/models/events.model'
import { Animal } from 'src/app/core/models/animal.model'

import * as moment from 'moment';

import { API_URI } from 'src/environments/environment'

@Injectable({
  providedIn: 'root'
})
export class EventDetailService {

  httpOptions = {
    headers: new HttpHeaders({
      'Content-Type':  'application/json',
    })
  };

  constructor(private http: HttpClient) { }

  getEvent(eventList: string, id: string): Observable<any>{
    return this.http.get(`${API_URI}${eventList}/${id}?populate=calving&populate=mount`)
  }

  getNav(eventList: string, id: string): Observable<any>{
    return this.http.get(`${API_URI}${eventList}/${id}/nav`)
  }

  updateEvent(eventList: string, event: BasicEvent): Observable<any>{
    return this.http.put(`${API_URI}${eventList}/${event._id}`, event)
  }

  getAllDams(): Observable<Animal[]>{
    return this.http.get<Animal[]>(`${API_URI}autocomplete/dams`)
  }

  getFilteredDams(filter: string): Observable<Animal[]>{
    if(filter === '') return of([])
    return this.http.get<Animal[]>(`${API_URI}autocomplete/dams?filter=${filter}`)
  }

  getAllSires(): Observable<Animal[]>{
    return this.http.get<Animal[]>(`${API_URI}autocomplete/sires`)
  }

  getFilteredSires(filter: string): Observable<Animal[]>{
    if(filter === '') return of([])
    return this.http.get<Animal[]>(`${API_URI}autocomplete/sires?filter=${filter}`)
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
    if (!outDate) {
      return Math.round(moment().diff(birth, 'years', true)*10)/10
    } else {
      return Math.round(moment(outDate).diff(birth, 'years', true)*10)/10
    }
  }

}
