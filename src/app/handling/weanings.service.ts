import { Injectable } from '@angular/core';

import { AngularFirestore } from '@angular/fire/firestore';

import { PaginatorService } from '../core/services/paginator.service'

@Injectable({
  providedIn: 'root'
})
export class WeaningsService extends PaginatorService{

  constructor(afs: AngularFirestore) {
    super(afs)
   }

   init(field: string, opts?: any){
     super.init('weanings', field, opts)
   }

   reorder(field:string, direction:'asc'|'desc'){
     super.init('weanings', field, {limit: this.query.limit, direction: direction, prepend: this.query.prepend})
   }}
