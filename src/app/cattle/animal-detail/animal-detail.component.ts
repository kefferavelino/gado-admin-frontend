import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router'
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Subscription } from 'rxjs'

import { Animal } from 'src/app/core/models/animal.model'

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

  currentID: string
  curAnimal: Animal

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
    dam: new FormControl(undefined),
    active: new FormControl(undefined, Validators.required),
    entry: new FormControl(undefined),
    entryType: new FormControl(undefined, Validators.required),
    exit: new FormControl(undefined),
    exitType: new FormControl(undefined, Validators.required),
    obs: new FormControl(undefined),
    firstBirth: new FormControl(undefined),
    countBirth: new FormControl(undefined),
    weaning: new FormGroup({
      _id: new FormControl(undefined),
      date: new FormControl(undefined),
      weight: new FormControl(undefined)
    }),
    weightHistory: new FormControl(undefined),
    firstMount: new FormControl(undefined),
    type: new FormControl(undefined),
    sisbov: new FormGroup({
      id: new FormControl(undefined),
      date: new FormControl(undefined),
    })
  })

  constructor(private animal: AnimalDetailService,
              private message: MessagingService,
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
        this.nav = nav
      })
    })
  }

  ngOnDestroy(){
    if(this.cattleSubscription) this.cattleSubscription.unsubscribe()
    if(this.paramSubscription) this.paramSubscription.unsubscribe()
    if(this.navSubscription) this.navSubscription.unsubscribe()
    if(this.curAnimal) this.curAnimal = undefined
  }

  exit(): void{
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

  save(): void {
    var updatedAnimal = this._correctNullValues(this.animalForm.value)
    if(updatedAnimal.birth) updatedAnimal.birth = this._formatDate(updatedAnimal.birth)
    updatedAnimal.sireType = (updatedAnimal.sire ? updatedAnimal.sire.type : 'Cattle')
    updatedAnimal.damType = (updatedAnimal.dam ? updatedAnimal.dam.type : 'Cattle')
    if(updatedAnimal.weaning) updatedAnimal.weaning.date = this._formatDate(updatedAnimal.weaning.date)

    console.log(updatedAnimal)

    const saveFn = this.currentID === 'new'
                  ? this.animal.createAnimal(updatedAnimal)
                  : this.animal.updateAnimal(updatedAnimal)

    // saveFn.subscribe(
    //   res => {this.message.success(`${res.name} atualizado com sucesso`, 'Boa doutor!')},
    //   err => {this.message.error(`Erro: ${err.error.message}`,'Não deu certo')}
    // )
  }

  delete(): void {
    this.message.confirmation('Deseja realmente apagar o registro?', 'Confirmação').subscribe(confirm => {
      if(confirm === true){
        this.animal.deleteAnimal(this.curAnimal).subscribe(
          res => {
            this.message.success(`${this.curAnimal.name} deletado com sucesso`, 'Boa doutor!')
            this.exit()
          },
          err => this.message.error(`Erro: ${err.error.message}`,'Não deu certo')
        )
      }
    })
  }

  private _formatDate(date: string | moment.Moment|null): string|undefined {
    if(date === null || date === 'Invalid Date') return undefined
    else
      return moment(date).format('YYYY-MM-DD')
  }

  private _correctNullValues(obj: any): any{
    for (let prop in obj) {
      if(obj[prop] === '' || obj[prop] === null || (obj[prop]._id !== undefined && !obj[prop]._id)){
        obj[prop] = undefined
      }
    }
    return obj
  }

}
