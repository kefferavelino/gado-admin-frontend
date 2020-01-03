import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { PaginatorService } from '../core/services/paginator.service'



@Injectable({
  providedIn: 'root'
})

export class SellingsService extends PaginatorService {

  constructor(http: HttpClient) {
    super(http)
  }

  get name(){
    return 'sellings'
  }

  init(field: string, opts?: any){
    super.init('transactions', field, { initialFilter: {fieldPath:'type', opStr:'', value:'SELL'}, ...opts})
  }

}
