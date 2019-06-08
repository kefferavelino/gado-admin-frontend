import { Injectable } from '@angular/core';

import { AngularFirestore } from '@angular/fire/firestore';

import { PaginatorService } from '../core/services/paginator.service'

@Injectable({
  providedIn: 'root'
})
export class BirthsService extends PaginatorService{

  constructor(afs: AngularFirestore) {
    super(afs)
   }

   init(field: string, opts?: any){
     super.init('births', field, opts)
   }

   reorder(field:string, direction:'asc'|'desc'){
     super.init('births', field, {limit: this.query.limit, direction: direction, prepend: this.query.prepend})
   }


}
