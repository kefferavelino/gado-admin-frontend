import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';

import { Observable } from 'rxjs'
import { map } from 'rxjs/operators'
import { BasicEvent, Mount, Birth, Weaning, Death } from 'src/app/core/models/events.model'

import { API_URI } from 'src/environments/environment'

interface AllEvents {
  living: {
    calving: Birth
    weaning: Weaning
    death: Death
  }
  breeding: {
    mounts: Mount[]
    calvings: Birth[]
  }
}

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

  getAllDams(): Observable<any>{
    return this.http.get(`${API_URI}autocomplete/dams`)
  }

  getAllSires(): Observable<any>{
    return this.http.get(`${API_URI}autocomplete/sires`)
  }

  getAllMountsByDam(damId: string): Observable<Mount[]>{
    return this.http.get<AllEvents>(`${API_URI}cattle/${damId}/eventsAll`).pipe(
      map(events => {
        return events.breeding.mounts.sort((a,b) => -a.date.localeCompare(b.date))
      })
    )
  }

}
