import { Injectable } from '@angular/core';

import { HttpClient } from '@angular/common/http';

import { PaginatorService } from '../core/services/paginator.service'
import { FarmService } from 'src/app/core/services/farm.service';

@Injectable({
  providedIn: 'root'
})
export class DeathsService extends PaginatorService{

  constructor(http: HttpClient,
              farmService: FarmService) {
    super(http, farmService)
  }

  get name(){
    return 'deaths'
  }

  init(field: string, opts?: any){
    super.init('deaths', field, opts)
  }

  transformData(data: any): any{
    data.map(value => {
      value.age = Math.round(value.age*100)/100
    })
    return data
  }
}
