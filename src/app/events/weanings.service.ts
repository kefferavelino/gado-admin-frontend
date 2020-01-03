import { Injectable } from '@angular/core';

import { HttpClient } from '@angular/common/http';

import { PaginatorService } from '../core/services/paginator.service'

@Injectable({
  providedIn: 'root'
})
export class WeaningsService extends PaginatorService{

  constructor(http: HttpClient) {
    super(http)
  }

  get name(){
    return 'weanings'
  }

  init(field: string, opts?: any){
    super.init('weanings', field, opts)
  }

}
