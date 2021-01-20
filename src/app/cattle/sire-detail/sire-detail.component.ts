import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router'
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Subscription, combineLatest } from 'rxjs'
import { switchMap, tap, take } from 'rxjs/operators'

import { Animal, Sire } from 'src/app/core/models/animal.model'

import { PaginatorService } from '../../core/services/paginator.service'
import { SiresService } from '../sires.service'
import { AnimalDetailService } from '../animal-detail/animal-detail.service'
import { MessagingService } from 'src/app/core/services/messaging.service'

import * as moment from 'moment';

@Component({
  selector: 'gadm-sire-detail',
  templateUrl: './sire-detail.component.html',
  styleUrls: ['./sire-detail.component.scss']
})
export class SireDetailComponent implements OnInit, OnDestroy {

  cattleSubscription: Subscription
  paramSubscription: Subscription
  navSubscription: Subscription
  updateSubscription: Subscription
  messageSubscription: Subscription
  deleteSubscription: Subscription

  currentID: string
  curAnimal: Animal|Sire
  animalList: string = 'sires'

  nav: {
    next:string
    prev:string
  }

  //initialize forms
  animalForm = new FormGroup({
    _id : new FormControl(undefined),
    id : new FormControl(undefined),
    sex : new FormControl(undefined, Validators.required),
    handlingId : new FormControl(undefined, Validators.required),
    name : new FormControl(undefined, Validators.required),
    breed : new FormControl(undefined, Validators.required),
    breeder : new FormControl(undefined),
    source : new FormControl(undefined),
    birth : new FormControl(undefined),
    type : new FormControl(undefined),
    obs : new FormControl(undefined),
    property: new FormControl(undefined),
  })

  constructor(private sires: SiresService,
              private animal: AnimalDetailService,
              private message: MessagingService,
              private router: Router,
              private route: ActivatedRoute) { }

  list: PaginatorService

  ngOnInit() {
    //set paginator service to be used
    this.list = this[history.state.list] ?? this['sires']

    // gets current animal info by url-param
    this.paramSubscription = this.route.params.pipe(
      tap(params => this.currentID = params.id),
      switchMap(params => combineLatest([this.animal.getAnimal(this.animalList, params.id), this.list.getNav(params.id)]))
    ).subscribe(([animal,nav]) => {
      this.nav = nav
      this.curAnimal = animal
      this.refresh()
    })

    console.log(history.state.list)
  }

  ngOnDestroy(){
    this.cattleSubscription?.unsubscribe()
    this.paramSubscription?.unsubscribe()
    this.navSubscription?.unsubscribe()
    this.updateSubscription?.unsubscribe()
    this.messageSubscription?.unsubscribe()
    this.deleteSubscription?.unsubscribe()
    if(this.curAnimal) this.curAnimal = undefined
  }

  callFByName(functionName: string){
    this[functionName]()
  }

  exit(): void{
    this.router.navigate(['cattle/sires'])
  }

  refresh(): void{
    this.animalForm.reset()
    this.animalForm.patchValue(this.curAnimal)
  }

  save(): void{
    var updatedAnimal = this._correctNullValues(this.animalForm.value)
    updatedAnimal.sireType = (updatedAnimal.sire?.type ?? 'Sire')
    updatedAnimal.damType = (updatedAnimal.dam?.type ?? 'Sire')

    const saveFn = this.currentID === 'new'
                  ? this.animal.createAnimal(this.animalList, updatedAnimal)
                  : this.animal.updateAnimal(this.animalList, updatedAnimal)

    this.updateSubscription = saveFn.pipe(take(1)).subscribe(
      res => {this.message.success(`${res.name} atualizado com sucesso`, 'Boa doutor!');},
      err => this.message.error(`Erro: ${err.message}`,'Não deu certo')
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
          err => this.message.error(`Erro: ${err.error?.message}`,'Não deu certo')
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
