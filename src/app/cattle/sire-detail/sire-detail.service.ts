import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';

import { Observable, of } from 'rxjs'
import { Sire } from 'src/app/core/models/animal.model'

import { API_URI } from 'src/environments/environment'


@Injectable({
  providedIn: 'root'
})
export class SireDetailService {

  private _initialData: any = {}

  constructor(private http: HttpClient) { }

  set initialData(data: any){
    this._initialData = data
  }

  getAnimalById(id: string): Observable<Sire>{
    if(id==='new') return of (this._initialData)
    return this.http.get<Sire>(`${API_URI}sires/${id}`)
  }

  getNav(id: string): Observable<any>{
    if(id === 'new') return of({})
    return this.http.get(`${API_URI}/sires/${id}/nav`)
  }

  updateSire(sire: Sire): Observable<Sire>{
    return this.http.put<Sire>(`${API_URI}sires/${sire._id}`, sire)
  }

  createSire(sire: Sire): Observable<Sire>{
    return this.http.post<Sire>(`${API_URI}sires/`, sire)
  }

  deleteSire(sire: Sire): Observable<Sire>{
    return this.http.delete<Sire>(`${API_URI}sires/${sire._id}`)
  }


}
