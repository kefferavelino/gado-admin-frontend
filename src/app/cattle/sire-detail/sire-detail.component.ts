import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router'
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Subscription } from 'rxjs'

import { Animal, Sire } from 'src/app/core/models/animal.model'

import { SireDetailService } from './sire-detail.service'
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

  currentID: string
  curAnimal: Animal|Sire

  nav: {
    next:string
    prev:string
  }

  sires: (Sire|Animal)[]
  //initialize forms
  animalForm = new FormGroup({
    _id : new FormControl(''),
    id : new FormControl(''),
    sex : new FormControl('', Validators.required),
    handlingId : new FormControl('', Validators.required),
    name : new FormControl('', Validators.required),
    breed : new FormControl('', Validators.required),
    breeder : new FormControl(''),
    source : new FormControl(''),
    birth : new FormControl(''),
    type : new FormControl(''),
    obs : new FormControl('')
  })

  constructor(private sire: SireDetailService,
              private message: MessagingService,
              private router: Router,
              private route: ActivatedRoute) { }

  ngOnInit() {
    // gets current animal info by url-param
    this.paramSubscription = this.route.params.subscribe(params => {
      this.currentID = params.id
      this.cattleSubscription = this.sire.getAnimalById(params.id).subscribe(
        sire => {
           this.curAnimal = sire
           this.refresh()
        }
      )
      //gets prev and next navigation links
      this.navSubscription = this.sire.getNav(this.currentID).subscribe(nav => {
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
    this.router.navigate(['cattle/sires'])
  }

  refresh(): void{
    this.animalForm.reset()
    this.animalForm.patchValue(this.curAnimal)
  }

  save(): void{
    var updatedSire = this._correctNullValues(this.animalForm.value)
    if(updatedSire.birth) updatedSire.birth = this._formatDate(updatedSire.birth)
    updatedSire.sireType = (updatedSire.sire ? updatedSire.sire.type : 'Sire')

    const saveFn = this.currentID === 'new'
                  ? this.sire.createSire(updatedSire)
                  : this.sire.updateSire(updatedSire)

    saveFn.subscribe(
      res => {this.message.success(`${res.name} atualizado com sucesso`, 'Boa doutor!');},
      err => this.message.error(`Erro: ${err.message}`,'Não deu certo')
    )
  }

  delete(): void {
    this.message.confirmation('Deseja realmente apagar o registro?', 'Confirmação').subscribe(confirm => {
      if(confirm === true){
        this.sire.deleteSire(this.curAnimal).subscribe(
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
      if(obj[prop] === '' ){
        obj[prop] = null
      }
    }
    return obj
  }
}
