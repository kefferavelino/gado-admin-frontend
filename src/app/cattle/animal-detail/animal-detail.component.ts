import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router'
import { UntypedFormControl, UntypedFormGroup, Validators } from '@angular/forms';
import { Subscription, combineLatest } from 'rxjs'
import { switchMap, tap } from 'rxjs/operators'

import { AnyAnimal } from 'src/app/core/models/animal.model'

import { PaginatorService } from '../../core/services/paginator.service'
import { CattleService } from '../cattle.service'
import { MessagingService } from 'src/app/core/services/messaging.service'

import { omitBy, isNil } from 'lodash'

@Component({
    selector: 'gadm-animal-detail',
    templateUrl: './animal-detail.component.html',
    styleUrls: ['./animal-detail.component.scss'],
    standalone: false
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
  animalForm = new UntypedFormGroup({
    id: new UntypedFormControl(undefined),
    _id: new UntypedFormControl(undefined),
    handlingId: new UntypedFormControl(undefined, Validators.required),
    birth: new UntypedFormControl(undefined, Validators.required),
    brand: new UntypedFormControl(undefined),
    breeder: new UntypedFormControl(undefined),
    age: new UntypedFormControl(undefined),
    color: new UntypedFormControl(undefined),
    breed: new UntypedFormControl(undefined, Validators.required),
    category: new UntypedFormControl(undefined),
    class: new UntypedFormControl(undefined),
    sex: new UntypedFormControl(undefined, Validators.required),
    lot: new UntypedFormControl(undefined),
    name: new UntypedFormControl(undefined),
    sire: new UntypedFormControl(undefined),
    sireType: new UntypedFormControl(undefined, Validators.required),
    damType: new UntypedFormControl(undefined, Validators.required),
    dam: new UntypedFormControl(undefined),
    active: new UntypedFormControl(undefined, Validators.required),
    entry: new UntypedFormControl(undefined),
    entryDate: new UntypedFormControl(undefined),
    entryType: new UntypedFormControl(undefined, Validators.required),
    exit: new UntypedFormControl(undefined),
    exitDate: new UntypedFormControl(undefined),
    exitType: new UntypedFormControl(undefined, Validators.required),
    obs: new UntypedFormControl(undefined),
    firstBirth: new UntypedFormControl(undefined),
    countBirth: new UntypedFormControl(undefined),
    weaning: new UntypedFormControl(undefined),
    weightHistory: new UntypedFormControl(undefined),
    firstMount: new UntypedFormControl(undefined),
    type: new UntypedFormControl(undefined),
    sisbov: new UntypedFormGroup({
      id: new UntypedFormControl(undefined),
      date: new UntypedFormControl(undefined),
    }),
    property: new UntypedFormControl(undefined),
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
    return omitBy(obj, isNil);
  }

}
