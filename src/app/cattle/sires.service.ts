import { Injectable } from '@angular/core';

import { HttpClient } from '@angular/common/http';

import { PaginatorService } from '../core/services/paginator.service'


@Injectable({
  providedIn: 'root'
})

export class SiresService extends PaginatorService{

  constructor(http: HttpClient) {
    super(http)
   }

   init(field: string, opts?: any){
     super.init('sires', field, opts)
   }

  reorder(field:string, direction: 'asc'|'desc'){
     super.reset('sires', field, {limit: this.query.limit, direction: direction, prepend: this.query.prepend, initialFilter: this.query.initialFilter})
   }

}
