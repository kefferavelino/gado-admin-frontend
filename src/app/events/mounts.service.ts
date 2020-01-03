import { Injectable } from '@angular/core';

import { HttpClient } from '@angular/common/http';

import { PaginatorService } from '../core/services/paginator.service'

@Injectable({
  providedIn: 'root'
})
export class MountsService extends PaginatorService{

  constructor(http: HttpClient) {
    super(http)
   }

   get name(){
     return 'mounts'
   }

   init(field: string, opts?: any){
     super.init('mounts', field, opts)
   }
}
