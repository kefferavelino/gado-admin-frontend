import { Component, OnInit, OnDestroy, OnChanges } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router'
import { FormControl, FormGroup } from '@angular/forms';
import { Observable, Subscription, combineLatest } from 'rxjs'
import { map } from 'rxjs/operators';

import { BasicAnimal, Animal, Sire } from 'src/app/core/models/animal.model'

import { CattleServiceOld } from 'src/app/core/services/cattle.service'
import { AnimalDetailService } from './animal-detail.service'
import { DbService } from '../../core/services/db.service'


@Component({
  selector: 'gadm-animal-detail',
  templateUrl: './animal-detail.component.html',
  styleUrls: ['./animal-detail.component.scss']
})
export class AnimalDetailComponent implements OnInit, OnDestroy, OnChanges {

  cattleSubscription: Subscription
  paramSubscription: Subscription

  currentID: string
  curAnimal: Animal
  cattle: Animal[]
  sires: (Sire|Animal|BasicAnimal)[]

  //initialize forms
  animalForm = new FormGroup({
    id: new FormControl(null),
    handlingId: new FormControl(null),
    birth: new FormGroup({
      id: new FormControl(null),
      date: new FormControl(null),
    }),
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
    dam: new FormControl(null),
    active: new FormControl(null),
    entry: new FormControl(null),
    exit: new FormControl(null),
    obs: new FormControl(null),
    firstBirth: new FormControl(null),
    countBirth: new FormControl(null),
    weaning: new FormControl(null),
    firstMount: new FormControl(null),
    sisbov: new FormGroup({
      id: new FormControl(null),
      date: new FormControl(null),
    })
  })

  constructor(private cattleService: CattleServiceOld,
              private animal: AnimalDetailService,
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
    })
  }

  ngOnDestroy(){
    if(this.cattleSubscription) this.cattleSubscription.unsubscribe()
    if(this.paramSubscription) this.paramSubscription.unsubscribe()
    if(this.curAnimal) this.curAnimal = undefined
  }

  ngOnChanges(){
  }

  nav_before():void{
    var nextId: string
     nextId = this.cattle[this.cattle.indexOf(this.curAnimal) - 1].id
     this.router.navigate(['/cattle/animal-detail/', nextId])
  }

  nav_next():void{
    var nextId: string
    nextId = this.cattle[this.cattle.indexOf(this.curAnimal) + 1].id
    this.router.navigate(['/cattle/animal-detail/', nextId])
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

    //correct date type - from moment.js to YYYY-MM-DD
    if(typeof(this.animalForm.get('birth').value.date) !== 'string')
      this.animalForm.patchValue({birth:{date: this.animalForm.get('birth').value.date.format('YYYY-MM-DD')}})

    let updateObj = {}

    //update Cattle
    updateObj[`cattle/${this.curAnimal.id}`] = this.animalForm.value

    //update own Birth
    updateObj[`births/${this.curAnimal.birth.id}/dam`] = this.animalForm.get('dam').value
    updateObj[`births/${this.curAnimal.birth.id}/sire`] = this.animalForm.get('sire').value
    updateObj[`births/${this.curAnimal.birth.id}/date`] = this.animalForm.get('birth').value.date
    updateObj[`births/${this.curAnimal.birth.id}/calf`] = (({id, handlingId, name, breed}) => ({id, handlingId, name, breed}))(this.animalForm.value)

    //update own Death
    if(this.curAnimal.exit && this.curAnimal.exit.type === 'P'){
      updateObj[`deaths/${this.curAnimal.exit.id}/dead`] = (({id, handlingId, name, breed}) => ({id, handlingId, name, breed}))(this.animalForm.value)
    }

    //update own Transactions

    //update own Weaning

    //update Vaccination

    //update Diagnosys

    //update child births

    //update child mounts


    //console.log(updateObj)
    //this.db.updateDbByObject(updateObj)
  }

}
