import { Injectable } from '@angular/core';

import { HttpClient } from '@angular/common/http';

import { CattleService } from './cattle.service'

@Injectable({
  providedIn: 'root'
})

export class CattleActiveService extends CattleService {

  constructor(http: HttpClient) {
    super(http)
  }

  get name(){
    return 'cattleActive'
  }

  init(field: string, opts?: any){
    super.init(field, {initialFilter: {fieldPath:'active', opStr:'', value:true}, ...opts})
  }


}
