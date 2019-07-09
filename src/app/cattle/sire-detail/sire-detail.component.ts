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
  navSubscription: Subscription

  currentID: string
  curAnimal: Animal|Sire

  navNext: string
  navPrev: string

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
    type : new FormControl(''),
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

      //gets prev and next navigation links
      this.navSubscription = this.sire.getNav(this.currentID).subscribe(nav => {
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

  nav_prev():void{
    this.router.navigate(['/cattle/sire-detail/'+ this.navPrev])
  }

  nav_next():void{
    this.router.navigate(['/cattle/sire-detail/'+ this.navNext])
  }

  navExit(): void{
    this.router.navigate(['cattle/sires'])
  }

  refresh(): void{
    this.animalForm.reset()
    this.animalForm.patchValue(this.curAnimal)
  }

  save(): void{
    var updatedSire = this.animalForm.value
    if(updatedSire.birth !== null) updatedSire.birth = moment(updatedSire.birth).format('YYYY-MM-DD')
    if(updatedSire.birth == 'Invalid Date') updatedSire.birth = null

    this.sire.updateSire(updatedSire).subscribe(res => {
      //console.log(res)
    })
  }
}
