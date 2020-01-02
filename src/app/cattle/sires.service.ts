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

   get name(){
     return 'sires'
   }

   init(field: string, opts?: any){
     super.init('sires', field, { select: 'handlingId name birth breed breeder obs',...opts})
   }

}
