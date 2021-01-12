import { Injectable } from '@angular/core';

import { HttpClient } from '@angular/common/http';

import { CattleService } from './cattle.service'
import { FarmService } from 'src/app/core/services/farm.service';

@Injectable({
  providedIn: 'root'
})

export class CattleActiveService extends CattleService {

  constructor(http: HttpClient,
              farmService: FarmService) {
    super(http, farmService)
  }

  get name(){
    return 'cattleActive'
  }

  init(field: string, opts?: any){
    super.init(field, {initialFilter: {fieldPath:'active', opStr:'', value:true}, ...opts})
  }


}
