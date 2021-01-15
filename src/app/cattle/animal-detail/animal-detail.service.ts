import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs'
import { shareReplay, map } from 'rxjs/operators'
import * as moment from 'moment';

import { FarmService } from 'src/app/core/services/farm.service';

import { Animal, Sire } from 'src/app/core/models/animal.model'
import { BasicEvent } from 'src/app/core/models/events.model'

import { API_URI } from 'src/environments/environment'

import { FbStorageService, FbImage } from 'src/app/core/services/fb-storage.service'

@Injectable({
  providedIn: 'root'
})
export class AnimalDetailService {

  private _initialData: any =
  {
    brand: 'AA',
    breeder: 'Fazenda Diamante',
    property: this.farmService.activeFarm.uid,
  }
  private queryProperties = this.farmService.visibleFarms.join(',')

  constructor(private http: HttpClient,
              private farmService: FarmService,
              private fb: FbStorageService) { }

    set initialData(data: any){
      this._initialData = {...this._initialData, ...data}
    }

    getAnimal(animalList: string, id: string): Observable<Animal>{
      if(id === 'new') return of(<Animal>this._initialData)
      return this.http.get<Animal>(`${API_URI}${animalList}/${id}?properties=${this.queryProperties}&populate=dam&populate=sire&populate=weaning&populate=entry&populate=exit&populate=calvings&populate=mounts`)
      .pipe(
        map(animal => {
          animal.age = this._calculateAge(animal.birth, animal.exit?.date)
          return animal
        })
      )
    }

    getAnimalEvents(animalList: string, id: string): Observable<BasicEvent[]>{
      return this.http.get<BasicEvent[]>(`${API_URI}${animalList}/${id}/events?properties=${this.queryProperties}`)
    }

    getAnimalPedigree(animalList: string, id: string): Observable<any>{
      return this.http.get(`${API_URI}${animalList}/${id}/pedigree?properties=${this.queryProperties}`)
    }

    getNav(animalList: string, id: string): Observable<any>{
      if(id === 'new') return of({})
      return this.http.get(`${API_URI}${animalList}/${id}/nav?properties=${this.queryProperties}`)
    }

    getAllDams(): Observable<Animal[]>{
      return this.http.get<Animal[]>(`${API_URI}autocomplete/dams?properties=${this.queryProperties}`)
    }

    getFilteredDams(filter: string): Observable<Animal[]>{
      if(filter === '') return of([])
      return this.http.get<Animal[]>(`${API_URI}autocomplete/dams?properties=${this.queryProperties}&filter=${filter}`)
    }

    getAllSires(): Observable<Animal[]>{
      return this.http.get<Animal[]>(`${API_URI}autocomplete/sires?properties=${this.queryProperties}`)
    }

    getFilteredSires(filter: string): Observable<Animal[]>{
      if(filter === '') return of([])
      return this.http.get<Animal[]>(`${API_URI}autocomplete/sires?properties=${this.queryProperties}&filter=${filter}`)
    }

    updateAnimal(animalList: string, animal: Animal|Sire): Observable<Animal|Sire>{
      return this.http.put<Animal|Sire>(`${API_URI}${animalList}/${animal._id}`, animal)
    }

    createAnimal(animalList: string, animal: Animal|Sire): Observable<Animal|Sire>{
      return this.http.post<Animal|Sire>(`${API_URI}${animalList}`, animal)
    }

    deleteAnimal(animalList: string, animal: Animal|Sire): Observable<Animal|Sire>{
      return this.http.delete<Animal|Sire>(`${API_URI}${animalList}/${animal._id}`)
    }

    getAnimalImages(id: string): Observable<FbImage[]>{
      return this.fb.getAllFiles(`cattle/${id}`).pipe(
        shareReplay(1),
        map(images => images?.reverse())
      )
    }

    uploadAnimalImage(id: string, image: File): Observable<any>{
      let path: string = `cattle/${id}/${moment().format()}`
      return this.fb.uploadFile(path, image)
    }

    deleteAnimalImage(imgURL: string): Observable<any>{
      return this.fb.deleteFile(imgURL)
    }

    private _calculateAge(birth:string, outDate?:string){
      return Math.round(moment(outDate).diff(birth, 'years', true)*10)/10
    }

  }
