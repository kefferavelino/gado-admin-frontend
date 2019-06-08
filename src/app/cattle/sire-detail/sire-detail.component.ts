import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router'
import { FormControl, FormGroup } from '@angular/forms';
import { Subscription } from 'rxjs'
import { combineLatest, map } from 'rxjs/operators';

import { Animal, Sire } from 'src/app/core/models/animal.model'

import { CattleServiceOld } from 'src/app/core/services/cattle.service'

@Component({
  selector: 'gadm-sire-detail',
  templateUrl: './sire-detail.component.html',
  styleUrls: ['./sire-detail.component.scss']
})
export class SireDetailComponent implements OnInit, OnDestroy {

  cattleSubscription: Subscription

  currentID: string
  curAnimal: Animal|Sire

  sires: (Sire|Animal)[]
  //initialize forms
  animalForm = new FormGroup({
    id : new FormControl(''),
    handlingId : new FormControl(''),
    name : new FormControl(''),
    breed : new FormControl(''),
    breeder : new FormControl(''),
    source : new FormControl(''),
    birth : new FormControl(''),
    obs : new FormControl('')
  })

  constructor(private cattleService: CattleServiceOld,
              private router: Router,
              private route: ActivatedRoute) { }

  ngOnInit() {
    // gets current animal info by url-param
    this.cattleSubscription = this.route.params.pipe(
      combineLatest(this.cattleService.siresAll$),
      map(([params, sires])=>{
        this.currentID = params.id
        this.sires = sires
        return sires.filter(animal => animal.id === params.id)
      })
    ).subscribe(animal => {
      this.curAnimal = animal[0]
      this.refresh()
    })
  }

  ngOnDestroy(){
    this.cattleSubscription.unsubscribe
  }

  nav_before():void{
    var nextId: string

     nextId = this.sires[this.sires.indexOf(this.curAnimal) - 1].id
     this.router.navigate(['/cattle/sire-detail/', nextId])
  }

  nav_next():void{
    var nextId: string
    nextId = this.sires[this.sires.indexOf(this.curAnimal) + 1].id
    this.router.navigate(['/cattle/sire-detail/', nextId])
  }

  navExit(): void{
    this.router.navigate(['cattle/sires'])
  }

  refresh(): void{
    this.animalForm.patchValue(this.curAnimal)
  }

  save(): void{
    console.log(this.animalForm.value)
  }
}
