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

   init(field: string, opts?: any){
     super.init('mounts', field, opts)
   }

   reorder(field:string, direction:'asc'|'desc'){
     super.init('mounts', field, {limit: this.query.limit, direction: direction, prepend: this.query.prepend})
   }

}
