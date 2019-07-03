import { Injectable } from '@angular/core';

import { HttpClient } from '@angular/common/http';

import { PaginatorService } from '../core/services/paginator.service'

@Injectable({
  providedIn: 'root'
})
export class BirthsService extends PaginatorService{

  constructor(http: HttpClient) {
    super(http)
   }

   init(field: string, opts?: any){
     super.init('calvings', field, opts)
   }

   reorder(field:string, direction:'asc'|'desc'){
     super.init('calvings', field, {limit: this.query.limit, direction: direction, prepend: this.query.prepend})
   }


}
