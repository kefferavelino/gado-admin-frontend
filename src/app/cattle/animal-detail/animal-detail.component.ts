import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router'
import { FormControl, FormGroup } from '@angular/forms';
import { Observable, Subscription, combineLatest } from 'rxjs'
import { map } from 'rxjs/operators';

import { Animal, Sire } from 'src/app/core/models/animal.model'

import { CattleService } from '../../core/services/cattle.service'

@Component({
  selector: 'gadm-animal-detail',
  templateUrl: './animal-detail.component.html',
  styleUrls: ['./animal-detail.component.scss']
})
export class AnimalDetailComponent implements OnInit, OnDestroy {

  cattleSubscription: Subscription

  currentID: string
  curAnimal: Animal
  cattle: Animal[]
  sires: (Sire|Animal)[]
  // animalForm: FormGroup
  //initialize forms
  animalForm = new FormGroup({
    id: new FormControl(null),
    handlingId: new FormControl(null),
    birth: new FormControl(null),
    age: new FormControl(null),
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
    firstMount: new FormControl(null)
  })

  constructor(private cattleService: CattleService,
              private router: Router,
              private route: ActivatedRoute) { }

  ngOnInit() {
    // gets current animal info by url-param
    this.cattleSubscription = combineLatest(this.route.params, this.cattleService.cattleAll$, this.cattleService.siresAll$).pipe(
      map(([params, cattle, sires])=>{
        this.currentID = params.id
        this.cattle = cattle
        this.sires = sires
        return cattle.filter(animal => animal.id === params.id)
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

     nextId = this.cattle[this.cattle.indexOf(this.curAnimal) - 1].id
     this.router.navigate(['/animal-detail/', nextId])
  }

  nav_next():void{
    var nextId: string
    nextId = this.cattle[this.cattle.indexOf(this.curAnimal) + 1].id
    this.router.navigate(['/animal-detail/', nextId])
  }

  navExit(): void{
    if(this.curAnimal.active){
      this.router.navigate(['/cattle-active'])
    } else {
      this.router.navigate(['/cattle-inactive'])
    }
  }

  refresh(): void{
    this.animalForm.patchValue(this.curAnimal)
  }

  save(): void{
    console.log(this.animalForm.value)
  }

}
