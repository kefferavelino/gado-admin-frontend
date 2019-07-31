import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';

import { Observable } from 'rxjs'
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
    return this.http.get<Transaction>(`${API_URI}transactions/${id}?populate=cattle.animalId`)
  }

  getNav(id: string): Observable<any>{
    return this.http.get(`${API_URI}transactions/${id}/nav`)
  }

}
