import { Injectable } from '@angular/core';

import { HttpClient } from '@angular/common/http';

import { PaginatorService } from '../core/services/paginator.service'
import { FarmService } from 'src/app/core/services/farm.service';

@Injectable({
  providedIn: 'root'
})
export class WeaningsService extends PaginatorService{

  constructor(http: HttpClient,
              farmService: FarmService) {
    super(http, farmService)
  }

  get name(){
    return 'weanings'
  }

  init(field: string, opts?: any){
    super.init('weanings', field, opts)
  }

}
