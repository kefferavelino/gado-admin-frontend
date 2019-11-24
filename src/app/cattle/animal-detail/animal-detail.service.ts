import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { Observable, of } from 'rxjs'
import { shareReplay, map } from 'rxjs/operators'
import { Animal } from 'src/app/core/models/animal.model'
import { BasicEvent } from 'src/app/core/models/events.model'

import { API_URI } from 'src/environments/environment'

import { FbStorageService, FbImage } from 'src/app/core/services/fb-storage.service'

import * as moment from 'moment';

@Injectable({
  providedIn: 'root'
})
export class AnimalDetailService {

  private _initialData: any =
  {
    brand: 'AA',
    breeder: 'Fazenda Diamante'
  }

  constructor(private http: HttpClient,
              private fb: FbStorageService) { }

  set initialData(data: any){
    this._initialData = {...this._initialData, ...data}
  }

  getAnimalById(id: string): Observable<Animal>{
    if(id === 'new') return of(<Animal>this._initialData)
    return this.http.get<Animal>(`${API_URI}/cattle/${id}?populate=dam&populate=sire&populate=weaning&populate=entry&populate=exit`).pipe(
      map(animal => {
            let birth = animal.birth ? animal.birth : ''
            let exit = animal.exit ? animal.exit.date : ''
            animal.age = this.calculateAge(birth, exit)
            return animal
      })
    )
  }

  getAnimalEventsById(id: string): Observable<BasicEvent[]>{
    return this.http.get<BasicEvent[]>(`${API_URI}/cattle/${id}/events`)
  }

  getAnimalPedigreeById(id: string): Observable<any>{
    return this.http.get(`${API_URI}/cattle/${id}/pedigree`)
  }

  getNav(id: string): Observable<any>{
    if(id === 'new') return of({})
    return this.http.get(`${API_URI}/cattle/${id}/nav`)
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

  updateAnimal(animal: Animal): Observable<Animal>{
    return this.http.put<Animal>(`${API_URI}cattle/${animal._id}`, animal)
  }

  createAnimal(animal: Animal): Observable<Animal>{
    return this.http.post<Animal>(`${API_URI}cattle`, animal)
  }

  deleteAnimal(animal: Animal): Observable<Animal>{
    return this.http.delete<Animal>(`${API_URI}cattle/${animal._id}`)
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

  private calculateAge(birth:string, outDate?:string){
    if (!outDate) {
      return Math.round(moment().diff(birth, 'years', true)*10)/10
    } else {
      return Math.round(moment(outDate).diff(birth, 'years', true)*10)/10
    }
  }

}
