import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { PaginatorService } from '../core/services/paginator.service'
import { FarmService } from 'src/app/core/services/farm.service';

import { Animal } from 'src/app/core/models/animal.model'

import * as moment from 'moment';

@Injectable({
  providedIn: 'root'
})

export class CattleService extends PaginatorService {

  constructor(http: HttpClient,
              farmService: FarmService) {
    super(http, farmService)
  }

  get name(){
    return 'cattle'
  }

  init(path: string, field:string, opts?: any){
    super.init(path , field, { select: 'handlingId name sex birth breed class lot',...opts})
  }

  transformData(data: any): any{
    data.map((value: Animal) => {
      let birth = value.birth ?? ''
      let exit = value.exit?.date ?? ''
      value.age = this._calculateAge(birth, exit)
    })
    return data
  }

  private _calculateAge(birth:string, outDate?:string){
    if (!outDate) {
      return Math.round(moment().diff(birth, 'years', true)*10)/10
    } else {
      return Math.round(moment(outDate).diff(birth, 'years', true)*10)/10
    }
  }
}
