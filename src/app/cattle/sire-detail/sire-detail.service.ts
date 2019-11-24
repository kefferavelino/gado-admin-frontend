import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';

import { Observable, of } from 'rxjs'
import { shareReplay } from 'rxjs/operators'

import { Sire } from 'src/app/core/models/animal.model'
import { BasicEvent } from 'src/app/core/models/events.model'

import { API_URI } from 'src/environments/environment'

import { FbStorageService, FbImage } from 'src/app/core/services/fb-storage.service'


@Injectable({
  providedIn: 'root'
})
export class SireDetailService {

  private _initialData: any = {}

  constructor(private http: HttpClient,
              private fb: FbStorageService) { }

  set initialData(data: any){
    this._initialData = data
  }

  getAnimalById(id: string): Observable<Sire>{
    if(id==='new') return of (this._initialData)
    return this.http.get<Sire>(`${API_URI}sires/${id}`)
  }

  getAnimalEventsById(id: string): Observable<BasicEvent[]>{
    return this.http.get<BasicEvent[]>(`${API_URI}/sires/${id}/events`)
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

  getAnimalImagesById(id: string): Observable<FbImage[]>{
    return this.fb.getAllFiles(`cattle/${id}`).pipe(
      shareReplay(1)
    )
  }

  uploadAnimalImage(id: string, image: File): Observable<any>{
    let path: string = `cattle/${id}/${image.name}`
    return this.fb.uploadFile(path, image)
  }

  deleteAnimalImage(imgURL: string): Observable<any>{
    return this.fb.deleteFile(imgURL)
  }


}
