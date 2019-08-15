import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';

import { Observable, of } from 'rxjs'
import { map } from 'rxjs/operators'
import { Transaction } from 'src/app/core/models/transaction.model'
import { Animal } from 'src/app/core/models/animal.model'


import { API_URI } from 'src/environments/environment'

@Injectable({
  providedIn: 'root'
})
export class TransactionDetailService {

  httpOptions = {
    headers: new HttpHeaders({
      'Content-Type':  'application/json',
    })
  };

  constructor(private http: HttpClient) { }

  getTransactionById(id: string): Observable<Transaction>{
    return this.http.get<Transaction>(`${API_URI}transactions/${id}?populate=cattle.animal`)
  }

  getNav(id: string): Observable<any>{
    return this.http.get(`${API_URI}transactions/${id}/nav`)
  }

  updateTransaction(transaction: Transaction): Observable<any>{
    return this.http.put(`${API_URI}transactions/${transaction._id}`, transaction)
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

  // _filterAdditional = (animal: Animal) => {
  //   if(!animal) return false
  //   return animal.handlingId.toLowerCase().includes(filter)
  // }

}
