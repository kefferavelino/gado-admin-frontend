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
    id: new FormControl(''),
    handlingId: new FormControl(''),
    birth: new FormControl(''),
    birthId: new FormControl(''),
    age: new FormControl(''),
    breed: new FormControl(''),
    category: new FormControl(''),
    class: new FormControl(''),
    sex: new FormControl(''),
    lot: new FormControl(''),
    name: new FormControl(''),
    sire: new FormControl(''),
    dam: new FormControl(''),
    active: new FormControl(''),
    in: new FormControl(''),
    inType: new FormControl(''),
    inId: new FormControl(''),
    out: new FormControl(''),
    outType: new FormControl(''),
    outId: new FormControl(''),
    obs: new FormControl(''),
    firstBirth: new FormControl(''),
    countBirth: new FormControl(''),
    weaning: new FormControl(''),
    firstMount: new FormControl('')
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

    // combineLatest(this.route.params, this.cattleService.cattleAll$, this.cattleService.siresAll$).subscribe(
    //   ([cattle, params]) => console.log('ok')
    // )

    // forkJoin(this.route.params,this.cattleService.cattleAll$, this.cattleService.siresAll$).pipe(
    //   map(([params, cattle, sires])=>{
    //     console.log(params.id)
    //     this.currentID = params.id
    //     this.cattle = cattle
    //     this.sires = sires
    //     return cattle.filter(animal => animal.id === params.id)
    //   })
    // ).subscribe(animal => {
    //   this.curAnimal = animal[0]
    //   this.refresh()
    // })

  }

  ngOnDestroy(){
    // this.cattleSubscription.unsubscribe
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
    this.animalForm.patchValue(
      {
        sire: this._getParentById(this.animalForm.value.sire),
        dam: this._getParentById(this.animalForm.value.dam)
      }
    )
  }

  save(): void{
    console.log(this.animalForm.value)
  }

  private _getParentById(id: string): Sire | Animal {

    if(id == null){
      return undefined
    }
    if (id[0] == 'S'){
      return this.sires.filter(sire => sire.id == id)[0]
    }
    else {
      return this.cattle.filter(animal => animal.id == id)[0]
    }
  }


}
