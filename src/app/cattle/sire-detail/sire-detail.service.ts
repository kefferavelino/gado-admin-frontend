import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';

import { Observable } from 'rxjs'
import { Sire } from 'src/app/core/models/animal.model'

import { API_URI } from 'src/environments/environment'


@Injectable({
  providedIn: 'root'
})
export class SireDetailService {

  httpOptions = {
    headers: new HttpHeaders({
      'Content-Type':  'application/json',
    })
  };

  constructor(private http: HttpClient) { }

  getAnimalById(id: string): Observable<Sire>{
    return this.http.get<Sire>(`${API_URI}sires/${id}`)
  }

  updateSire(sire: Sire): Observable<Sire>{
    return this.http.put<Sire>(`${API_URI}sires/${sire._id}`, sire)
  }


}
