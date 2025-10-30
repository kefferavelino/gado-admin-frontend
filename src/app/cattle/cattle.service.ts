import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs'
import { shareReplay, map } from 'rxjs/operators'

import { PaginatorService } from '../core/services/paginator.service'
import { FarmService } from 'src/app/core/services/farm.service';
import { FbStorageService, FbImage } from 'src/app/core/services/fb-storage.service'

import { Animal, Sire } from 'src/app/core/models/animal.model'
import { BasicEvent } from 'src/app/core/models/events.model'

import { API_URI } from 'src/environments/environment'

import * as dayjs from 'dayjs';

@Injectable({
  providedIn: 'root'
})

export class CattleService extends PaginatorService {

  private _initialData: any = {
    active: true,
    type: 'Cattle',
    entryType: 'Initial',
  }

  constructor(http: HttpClient,
              farmService: FarmService,
              private fb: FbStorageService) {
    super(http, farmService)
  }

  set initialData(data: any){
    this._initialData = {...this._initialData, ...data}
  }

  //fetch paginated data from server - to be used for lists
  init(path: string, field:string, opts?: any){
    super.init(path , field, { select: 'handlingId name sex birth breed class lot',...opts})
  }

  transformData(data: any): any {
    data.map((value: Animal) => {
      let birth = value.birth ?? ''
      let exit = value.exit?.date ?? ''
      value.age = this._calculateAge(birth, exit)
    })
    return data
  }

  //API bridge - used to CRUD operations
  createAnimal(animalList: string, animal: Animal|Sire): Observable<Animal|Sire>{
    return this.http.post<Animal|Sire>(`${API_URI}${animalList}`, animal)
  }

  createMultipleCattle(animalList: string, cattle: Animal[], date?: string): Observable<Animal|Sire>[]{
    date = date ?? dayjs().format('YYYY-MM-DD')
    const farm = this.farmService.activeFarm
    const defaults = farm ? { property: farm.uid, breeder: farm.name, brand: farm.brand } : {}
    return cattle.map( animal => this.createAnimal(animalList, { ...animal, ...this._initialData, ...defaults, entryDate: date}) )
  }

  patchAnimal(animalList:string, animal: Animal): Observable<Animal>{
    return this.http.patch<Animal>(`${API_URI}${animalList}/${animal._id}`, animal)
  }

  patchMultipleCattle(animalList: string,cattle: Animal[]): Observable<Animal>[]{
    return cattle.map( animal => this.patchAnimal(animalList, animal) )
  }

  deleteAnimal(animalList: string, animal: Animal|Sire): Observable<Animal|Sire>{
    return this.http.delete<Animal|Sire>(`${API_URI}${animalList}/${animal._id}`)
  }

  deleteMultipleCattle(animalList: string, cattle: Animal[]): Observable<Animal|Sire>[]{
    return cattle.map( animal => this.deleteAnimal(animalList, animal) )
  }

  getAnimal(animalList: string, id: string): Observable<Animal>{
    if(id === 'new') return of(<Animal>this._initialData)
    return this.http.get<Animal>(`${API_URI}${animalList}/${id}?populate=dam&populate=sire&populate=weaning&populate=entry&populate=exit&populate=calvings&populate=mounts`)
    .pipe(
      map(animal => {
        animal.age = this._calculateAge(animal.birth, animal.exit?.date)
        return animal
      })
    )
  }

  getAnimalEvents(animalList: string, id: string): Observable<BasicEvent[]>{
    return this.http.get<BasicEvent[]>(`${API_URI}${animalList}/${id}/events`)
  }

  getAnimalPedigree(animalList: string, id: string): Observable<any>{
    return this.http.get(`${API_URI}${animalList}/${id}/pedigree`)
  }

  // getNav(animalList: string, id: string): Observable<any>{
  //   if(id === 'new') return of({})
  //   return this.http.get(`${API_URI}${animalList}/${id}/nav`)
  // }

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

  updateAnimal(animalList: string, animal: Animal|Sire): Observable<Animal|Sire>{
    return this.http.put<Animal|Sire>(`${API_URI}${animalList}/${animal._id}`, animal)
  }

  getAnimalImages(id: string): Observable<FbImage[]>{
    return this.fb.getAllFiles(`cattle/${id}`).pipe(
      shareReplay(1),
      map(images => images?.reverse())
    )
  }

  uploadAnimalImage(id: string, image: File): Observable<any>{
    let path: string = `cattle/${id}/${dayjs().format()}`
    return this.fb.uploadFile(path, image)
  }

  deleteAnimalImage(imgURL: string): Observable<any>{
    return this.fb.deleteFile(imgURL)
  }

  private _calculateAge(birth:string, outDate?:string){
    return Math.round(dayjs(outDate).diff(birth, 'years', true)*10)/10
  }

}
