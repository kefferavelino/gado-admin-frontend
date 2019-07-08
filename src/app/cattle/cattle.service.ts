import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { PaginatorService } from '../core/services/paginator.service'

import { Animal } from 'src/app/core/models/animal.model'


import * as moment from 'moment';

@Injectable({
  providedIn: 'root'
})

export class CattleService extends PaginatorService {

  constructor(http: HttpClient) {
    super(http)
   }

   init(field: string, opts?: any){
     super.init('cattle', field, opts)
   }

   reorder(field:string, direction:'asc'|'desc'){
     super.reset('cattle', field, {limit: this.query.limit, direction: direction, prepend: this.query.prepend})

   }

   transformData(data: any): any{
     data.map((value: Animal) => {
       let birth = value.birth ? value.birth : ''
       let exit = value.exit ? value.exit.date : ''
        value.age = this.calculateAge(birth, exit)
       })
       return data
   }

   private calculateAge(birth:string, outDate?:string){
      if (!outDate) {
        return Math.round(moment().diff(birth, 'years', true)*10)/10
      } else {
        return Math.round(moment(outDate).diff(birth, 'years', true)*10)/10
      }
    }





}
