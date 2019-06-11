import { Injectable } from '@angular/core';

import { AngularFirestore } from '@angular/fire/firestore';

import { PaginatorService } from '../core/services/paginator.service'

import * as moment from 'moment';

@Injectable({
  providedIn: 'root'
})

export class CattleActiveService extends PaginatorService {

  constructor(afs: AngularFirestore) {
    super(afs)
   }

   init(field: string, opts?: any){
     super.init('cattle', field, opts)
   }

   reorder(field:string, direction:'asc'|'desc'){
     super.reset('cattle', field, {limit: this.query.limit, direction: direction, prepend: this.query.prepend, initialFilter: this.query.initialFilter})

   }

   transformData(data: any): any{
     data.map(value => {
       let birth = value.birth ? value.birth.date : ''
       let exit = value.exit ? value.exit.date : ''
        value.age = this.calculateAge(birth, exit)
        //value.age=1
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
