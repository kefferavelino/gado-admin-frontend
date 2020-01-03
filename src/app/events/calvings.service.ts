import { Injectable } from '@angular/core';

import { HttpClient } from '@angular/common/http';

import { PaginatorService } from '../core/services/paginator.service'

@Injectable({
  providedIn: 'root'
})
export class CalvingsService extends PaginatorService{

  constructor(http: HttpClient) {
    super(http)
   }

   get name(){
     return 'calvings'
   }

   init(field: string, opts?: any){
     super.init('calvings', field, opts)
   }
}
