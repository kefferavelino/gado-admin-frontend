import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router'
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Subscription, combineLatest } from 'rxjs'
import { switchMap, tap } from 'rxjs/operators'

import { Animal, AnyAnimal } from 'src/app/core/models/animal.model'

import { PaginatorService } from '../../core/services/paginator.service'
import { CattleService } from '../cattle.service'
import { MessagingService } from 'src/app/core/services/messaging.service'

import * as _ from 'lodash'

@Component({
  selector: 'gadm-animal-detail',
  templateUrl: './animal-detail.component.html',
  styleUrls: ['./animal-detail.component.scss']
})
export class AnimalDetailComponent implements OnInit, OnDestroy {

  cattleSubscription: Subscription
  paramSubscription: Subscription
  navSubscription: Subscription
  saveSubscription: Subscription
  messageSubscription: Subscription
  deleteSubscription: Subscription

  currentID: string
  curAnimal: AnyAnimal
  animalList: string = 'cattle'

  nav: {
    next:string
    prev:string
  }

  //initialize forms
  animalForm = new FormGroup({
    id: new FormControl(undefined),
    _id: new FormControl(undefined),
    handlingId: new FormControl(undefined, Validators.required),
    birth: new FormControl(undefined, Validators.required),
    brand: new FormControl(undefined),
    breeder: new FormControl(undefined),
    age: new FormControl(undefined),
    color: new FormControl(undefined),
    breed: new FormControl(undefined, Validators.required),
    category: new FormControl(undefined),
    class: new FormControl(undefined),
    sex: new FormControl(undefined, Validators.required),
    lot: new FormControl(undefined),
    name: new FormControl(undefined),
    sire: new FormControl(undefined),
    sireType: new FormControl(undefined, Validators.required),
    damType: new FormControl(undefined, Validators.required),
    dam: new FormControl(undefined),
    active: new FormControl(undefined, Validators.required),
    entry: new FormControl(undefined),
    entryDate: new FormControl(undefined),
    entryType: new FormControl(undefined, Validators.required),
    exit: new FormControl(undefined),
    exitDate: new FormControl(undefined),
    exitType: new FormControl(undefined, Validators.required),
    obs: new FormControl(undefined),
    firstBirth: new FormControl(undefined),
    countBirth: new FormControl(undefined),
    weaning: new FormControl(undefined),
    weightHistory: new FormControl(undefined),
    firstMount: new FormControl(undefined),
    type: new FormControl(undefined),
    sisbov: new FormGroup({
      id: new FormControl(undefined),
      date: new FormControl(undefined),
    }),
    property: new FormControl(undefined),
  })

  list: PaginatorService

  constructor(protected cattle: CattleService,
              protected message: MessagingService,
              protected router: Router,
              protected route: ActivatedRoute) { }

  ngOnInit() {
    this.list = this.cattle
    // gets current animal info by url-param
    this.paramSubscription = this.route.params.pipe(
      tap(params => this.currentID = params.id),
      switchMap(params => combineLatest([this.cattle.getAnimal(this.animalList, params.id), this.list.getNav(params.id)])),
    ).subscribe(([animal,nav]) => {
      this.nav = nav
      this.curAnimal = animal
      this.refresh()
    })
  }

  ngOnDestroy(){
    this.cattleSubscription?.unsubscribe()
    this.paramSubscription?.unsubscribe()
    this.navSubscription?.unsubscribe()
    this.saveSubscription?.unsubscribe()
    this.messageSubscription?.unsubscribe()
    this.deleteSubscription?.unsubscribe()
    if(this.curAnimal) this.curAnimal = undefined
  }

  callFByName(functionName: string){
    this[functionName]()
  }

  exit(): void {
    const exitList: string = history?.state?.list || 'active'
    this.router.navigate([`/cattle/${exitList}`])
  }

  refresh(): void{
    this.animalForm.reset()
    this.animalForm.patchValue(this.curAnimal)
  }

  save(): void {
    var updatedAnimal = this._correctNullValues(this.animalForm.value)
    updatedAnimal.sireType = (updatedAnimal.sire?.type ?? 'Cattle')
    updatedAnimal.damType = (updatedAnimal.dam?.type ?? 'Cattle')
    const saveFn = this.currentID === 'new'
                  ? this.cattle.createAnimal(this.animalList, updatedAnimal)
                  : this.cattle.updateAnimal(this.animalList, updatedAnimal)

    this.message.feedbackAction(saveFn, 'cattle', 'save')
  }

  delete(): void {
    this.message.feedbackActionAfterConfirm(this.cattle.deleteAnimal(this.animalList, this.curAnimal), 'cattle', 'delete', ()=>this.exit())
  }

  protected _correctNullValues(obj: any): any{
    return _.omitBy(obj, _.isNil);
  }

}
