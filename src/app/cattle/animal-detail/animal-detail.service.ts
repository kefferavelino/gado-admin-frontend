import { Injectable } from '@angular/core';
import { AngularFirestore } from '@angular/fire/firestore';

import { Observable, defer } from 'rxjs'
import { map } from 'rxjs/operators'
import { Animal } from 'src/app/core/models/animal.model'


import * as moment from 'moment';


@Injectable({
  providedIn: 'root'
})
export class AnimalDetailService {

  constructor(private afs: AngularFirestore) { }

  getAnimalById(id: string): Observable<Animal>{
    return this.afs.doc<Animal>('/cattle/' + id).valueChanges().pipe(
      map(animal => {
        let birth = animal.birth ? animal.birth.date : ''
        let exit = animal.exit ? animal.exit.date : ''
        animal.age = this.calculateAge(birth, exit)
        return animal
      })
    )
  }

  private calculateAge(birth:string, outDate?:string){
    if (!outDate) {
      return Math.round(moment().diff(birth, 'years', true)*10)/10
    } else {
      return Math.round(moment(outDate).diff(birth, 'years', true)*10)/10
    }
  }

}
