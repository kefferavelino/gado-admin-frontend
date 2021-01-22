import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';

import { Observable, of } from 'rxjs'
import { map } from 'rxjs/operators'
import * as moment from 'moment';

import { FarmService } from 'src/app/core/services/farm.service';
import { Transaction } from 'src/app/core/models/transaction.model'
import { Animal } from 'src/app/core/models/animal.model'

import { API_URI } from 'src/environments/environment'

@Injectable({
  providedIn: 'root'
})
export class TransactionDetailService {

  private _initialData: any =
  {
    type: 'SELL',
    date: moment().format('YYYY-MM-DD'),
    property: this.farmService.activeFarm.uid,
  }

  private _initialAnimal: any = {
      property: this.farmService.activeFarm.uid,
      active: true,
      type: 'Cattle',
      entryDate: moment().format('YYYY-MM-DD'),
      entryType: 'Transaction',
  }

  get activeFarm(){
    return this.farmService.activeFarm
  }

  constructor(private http: HttpClient,
              private farmService: FarmService) { }

  setInitialData(data: any){
    this._initialData = {...this._initialData, ...data}
  }

  getTransactionById(id: string): Observable<Transaction>{
    if(id === 'new') return of(this._initialData)
    return this.http.get<Transaction>(`${API_URI}transactions/${id}?populate=cattle.animal,handlingId name breed birth age sex property active type`)
  }

  getNav(id: string): Observable<any>{
    if(id === 'new') return of({})
    return this.http.get(`${API_URI}transactions/${id}/nav`)
  }

  updateTransaction(transaction: Transaction): Observable<any>{
    return this.http.put(`${API_URI}transactions/${transaction._id}`, transaction)
  }

  createTransaction(transaction: Transaction): Observable<any>{
    return this.http.post(`${API_URI}transactions/`, transaction)
  }

  deleteTransaction(transaction: Transaction): Observable<any>{
    return this.http.delete(`${API_URI}transactions/${transaction._id}`)
  }

  getAnimalOptions(filter: string, additional: Animal[] = []): Observable<Animal[]>{
    if(filter === '') return of([])
    return this.http.get<Animal[]>(`${API_URI}autocomplete/actives?filter=${filter}`).pipe(
        map(options => [...options, ...additional.filter(animal => {
          //filter additional cattle that matches filter
          if(!animal) return false
          return (animal.handlingId.includes(filter) || animal.name.toLowerCase().includes(filter.toLowerCase()))
        })
      ])
    )
  }

  private _correctNullValues(obj: any): any{
    for (let prop in obj)
      obj[prop] =  (obj[prop] || (obj[prop] === '' ? undefined : obj[prop])) ?? undefined
    return obj
  }
}
