import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router'
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Subscription, combineLatest } from 'rxjs'
import { switchMap, tap, take } from 'rxjs/operators'

import { Animal } from 'src/app/core/models/animal.model'

import { PaginatorService } from '../../core/services/paginator.service'
import { CattleService } from '../cattle.service'
import { CattleActiveService } from '../cattle-active.service'

import { AnimalDetailService } from './animal-detail.service'
import { MessagingService } from 'src/app/core/services/messaging.service'

import * as moment from 'moment';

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
  curAnimal: Animal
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

  constructor(private cattle: CattleService,
              private cattleActive: CattleActiveService,
              private animal: AnimalDetailService,
              private message: MessagingService,
              private router: Router,
              private route: ActivatedRoute) { }

  ngOnInit() {
    //set paginator service to be used
    this.list = this[history.state.list] ?? this['cattleActive']

    // gets current animal info by url-param
    this.paramSubscription = this.route.params.pipe(
      tap(params => this.currentID = params.id),
      //switchMap(params => combineLatest(this.animal.getAnimal(this.animalList, params.id), this.animal.getNav(this.animalList, params.id)))
      switchMap(params => combineLatest(this.animal.getAnimal(this.animalList, params.id), this.list.getNav(params.id))),
      //tap(([animal, nav]) => console.log(nav))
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

  exit(): void{
    if(history.state.list==='cattleActive'){
      this.router.navigate(['/cattle/active'])
    } else {
      this.router.navigate(['/cattle/inactive'])
    }
  }

  refresh(): void{
    this.animalForm.reset()
    this.animalForm.patchValue(this.curAnimal)
  }

  save(): void {
    var updatedAnimal = this._correctNullValues(this.animalForm.value)
    updatedAnimal.sireType = (updatedAnimal.sire?.type ?? 'Cattle')
    updatedAnimal.damType = (updatedAnimal.dam?.type ?? 'Cattle')
    console.log(updatedAnimal)
    const saveFn = this.currentID === 'new'
                  ? this.animal.createAnimal(this.animalList, updatedAnimal)
                  : this.animal.updateAnimal(this.animalList, updatedAnimal)

    this.saveSubscription = saveFn.pipe(take(1)).subscribe(
      res => {this.message.success(`${res.name} atualizado com sucesso`, 'Boa doutor!')},
      err => {this.message.error(`Erro: ${err.error?.message}`,'Não deu certo')}
    )
  }

  delete(): void {
    this.messageSubscription = this.message.confirmation('Deseja realmente apagar o registro?', 'Confirmação')
    .pipe(take(1))
    .subscribe(confirm => {
      if(confirm === true){
        this.deleteSubscription = this.animal.deleteAnimal(this.animalList, this.curAnimal).pipe(take(1)).subscribe(
          res => {
            this.message.success(`${this.curAnimal.name} deletado com sucesso`, 'Boa doutor!')
            this.exit()
          },
          err => this.message.error(`Erro: ${err.error.message}`,'Não deu certo')
        )
      }
    })
  }

  private _correctNullValues(obj: any): any{
    for (let prop in obj)
      obj[prop] =  (obj[prop] || (obj[prop] === '' ? undefined : obj[prop])) ?? undefined
    return obj
  }

}
