import { Component, OnInit, OnDestroy, OnChanges } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router'
import { FormControl, FormGroup } from '@angular/forms';
import { Subscription } from 'rxjs'

import { Animal } from 'src/app/core/models/animal.model'

import { AnimalDetailService } from './animal-detail.service'

import * as moment from 'moment';

@Component({
  selector: 'gadm-animal-detail',
  templateUrl: './animal-detail.component.html',
  styleUrls: ['./animal-detail.component.scss']
})
export class AnimalDetailComponent implements OnInit, OnDestroy, OnChanges {

  cattleSubscription: Subscription
  paramSubscription: Subscription
  navSubscription: Subscription

  currentID: string
  curAnimal: Animal

  navNext: string
  navPrev: string

  //initialize forms
  animalForm = new FormGroup({
    id: new FormControl(null),
    _id: new FormControl(null),
    handlingId: new FormControl(null),
    birth: new FormControl(null),
    brand: new FormControl(null),
    breeder: new FormControl(null),
    age: new FormControl(null),
    color: new FormControl(null),
    breed: new FormControl(null),
    category: new FormControl(null),
    class: new FormControl(null),
    sex: new FormControl(null),
    lot: new FormControl(null),
    name: new FormControl(null),
    sire: new FormControl(null),
    sireType: new FormControl(null),
    dam: new FormControl(null),
    active: new FormControl(null),
    entry: new FormControl(null),
    exit: new FormControl(null),
    obs: new FormControl(null),
    firstBirth: new FormControl(null),
    countBirth: new FormControl(null),
    weaning: new FormGroup({
      _id: new FormControl(null),
      date: new FormControl(null),
      weight: new FormControl(null)
    }),
    weightHistory: new FormControl(null),
    firstMount: new FormControl(null),
    type: new FormControl(null),
    sisbov: new FormGroup({
      id: new FormControl(null),
      date: new FormControl(null),
    })
  })

  constructor(private animal: AnimalDetailService,
              private router: Router,
              private route: ActivatedRoute) { }

  ngOnInit() {

    // gets current animal info by url-param
    this.paramSubscription = this.route.params.subscribe(params => {
      this.currentID = params.id
      this.cattleSubscription = this.animal.getAnimalById(params.id).subscribe(
        animal => {
           this.curAnimal = animal
           this.refresh()
        }
      )

      //gets prev and next navigation links
      this.navSubscription = this.animal.getNav(this.currentID).subscribe(nav => {
        this.navNext = nav.next
        this.navPrev = nav.prev
      })
    })


  }

  ngOnDestroy(){
    if(this.cattleSubscription) this.cattleSubscription.unsubscribe()
    if(this.paramSubscription) this.paramSubscription.unsubscribe()
    if(this.navSubscription) this.navSubscription.unsubscribe()
    if(this.curAnimal) this.curAnimal = undefined
  }

  ngOnChanges(){
  }

  nav_prev():void{
    this.router.navigate(['/cattle/animal-detail/'+ this.navPrev])
  }

  nav_next():void{
    this.router.navigate(['/cattle/animal-detail/'+ this.navNext])
  }

  navExit(): void{
    if(this.curAnimal.active){
      this.router.navigate(['/cattle/active'])
    } else {
      this.router.navigate(['/cattle/inactive'])
    }
  }

  refresh(): void{
    this.animalForm.reset()
    this.animalForm.patchValue(this.curAnimal)
  }

  save(): void{
    console.log(this.animalForm.value)

    var updatedAnimal = this.animalForm.value

    //correct date values
    if(updatedAnimal.birth !== null) updatedAnimal.birth = moment(updatedAnimal.birth).format('YYYY-MM-DD')
    if(updatedAnimal.birth === 'Invalid Date') updatedAnimal.birth = null

    //correct parents
    updatedAnimal.sireObj = updatedAnimal.sire
    updatedAnimal.sireType = (updatedAnimal.sireObj ? updatedAnimal.sireObj.type : 'Cattle')
    updatedAnimal.damObj = updatedAnimal.dam
    updatedAnimal.sire = (updatedAnimal.sire ? updatedAnimal.sire._id : null)
    updatedAnimal.dam = (updatedAnimal.dam ? updatedAnimal.dam._id : null)

    //correct events - weaning
    if(updatedAnimal.weaning._id !== null) {
      if(updatedAnimal.weaning.date !== null) updatedAnimal.weaning.date = moment(updatedAnimal.weaning.date).format('YYYY-MM-DD')
      if(updatedAnimal.weaning.date === 'Invalid Date') updatedAnimal.weaning.date = null
      updatedAnimal.weaningObj = updatedAnimal.weaning
      updatedAnimal.weaning = updatedAnimal.weaningObj._id
    } else {
      delete updatedAnimal.weaning
    }

    this.animal.updateAnimal(updatedAnimal).subscribe(res => {
      //console.log(res)
    })

  }

}
