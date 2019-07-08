import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router'
import { FormControl, FormGroup } from '@angular/forms';
import { Subscription } from 'rxjs'

import { Animal, Sire } from 'src/app/core/models/animal.model'

import { SireDetailService } from './sire-detail.service'

import * as moment from 'moment';

@Component({
  selector: 'gadm-sire-detail',
  templateUrl: './sire-detail.component.html',
  styleUrls: ['./sire-detail.component.scss']
})
export class SireDetailComponent implements OnInit, OnDestroy {

  cattleSubscription: Subscription
  paramSubscription: Subscription

  currentID: string
  curAnimal: Animal|Sire

  sires: (Sire|Animal)[]
  //initialize forms
  animalForm = new FormGroup({
    _id : new FormControl(''),
    id : new FormControl(''),
    sex : new FormControl(''),
    handlingId : new FormControl(''),
    name : new FormControl(''),
    breed : new FormControl(''),
    breeder : new FormControl(''),
    source : new FormControl(''),
    birth : new FormControl(''),
    obs : new FormControl('')
  })

  constructor(private sire: SireDetailService,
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
    })
  }

  ngOnDestroy(){
    this.cattleSubscription.unsubscribe
  }

  nav_before():void{

  }

  nav_next():void{

  }

  navExit(): void{
    this.router.navigate(['cattle/sires'])
  }

  refresh(): void{
    this.animalForm.patchValue(this.curAnimal)
  }

  save(): void{
    var updatedSire = this.animalForm.value
    if(updatedSire.birth !== null) updatedSire.birth = moment(updatedSire.birth).format('YYYY-MM-DD')
    if(updatedSire.birth !== 'Invalid Date') updatedSire.birth = null

    this.sire.updateSire(updatedSire).subscribe(res => {
      console.log(res)
    })
  }
}
