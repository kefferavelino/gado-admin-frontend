import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs'

import { FarmService } from 'src/app/core/services/farm.service';
import { Animal } from 'src/app/core/models/animal.model'
import { API_URI } from 'src/environments/environment'

import * as moment from 'moment'

@Injectable({
  providedIn: 'root'
})
export class AddMultipleService {

  initialData: any

  constructor(private http: HttpClient,
              private farmService: FarmService) {

                this.initialData = {
                  property: this.farmService.activeFarm.uid,
                  breeder: this.farmService.activeFarm.name,
                  brand: this.farmService.activeFarm.brand,
                  active: true,
                  type: 'Cattle',
                  entryType: 'Initial',
                }
              }


  createAnimal(animal: Animal): Observable<Animal>{
    return this.http.post<Animal>(`${API_URI}cattle`, animal)
  }

  addMultipleCattle(cattle: Animal[], date?: string): Observable<Animal>[]{
    date = date ?? moment().format('YYYY-MM-DD')
    return cattle.map( animal => this.createAnimal({...animal, ...this.initialData, entryDate: date}) )
  }

  patchAnimal(animal: Animal): Observable<Animal>{
    return this.http.patch<Animal>(`${API_URI}cattle/${animal._id}`, animal)
  }

  patchMultipleCattle(cattle: Animal[]): Observable<Animal>[]{
    return cattle.map( animal => this.patchAnimal(animal) )
  }

  deleteAnimal(animal: Animal): Observable<Animal>{
    return this.http.delete<Animal>(`${API_URI}cattle/${animal._id}`)
  }

  deleteMultipleCattle(cattle: Animal[]): Observable<Animal>[]{
    return cattle.map( animal => this.deleteAnimal(animal) )
  }

}
