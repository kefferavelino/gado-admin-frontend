import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';

import { Observable } from 'rxjs'
import { BasicEvent } from 'src/app/core/models/events.model'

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

  updateSire(eventList: string, event: BasicEvent): Observable<any>{
    return this.http.put(`${API_URI}${eventList}/${event._id}`, event)
  }

  getAllDams(): Observable<any>{
    return this.http.get(`${API_URI}autocomplete/dams`)
  }

  getAllSires(): Observable<any>{
    return this.http.get(`${API_URI}autocomplete/sires`)
  }

}
