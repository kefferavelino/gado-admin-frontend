import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router'
import { FormControl, FormGroup } from '@angular/forms';
import { Subscription } from 'rxjs'
import { combineLatest, map } from 'rxjs/operators';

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
  sires: Sire[]
  animalForm: FormGroup

  constructor(private cattleService: CattleService,
              private router: Router,
              private route: ActivatedRoute) { }

  ngOnInit() {
    // gets current animal info by url-param
    this.cattleSubscription = this.route.params.pipe(
      combineLatest(this.cattleService.cattleAll$, this.cattleService.siresAll$),
      map(([params, cattle, sires])=>{
        this.currentID = params.id
        this.cattle = cattle
        this.sires = sires
        return cattle.filter(animal => animal.id === params.id)
      })
    ).subscribe(animal => {
      this.curAnimal = animal[0]

      //initialize forms
      this.animalForm = new FormGroup({
        name : new FormControl(this.curAnimal.name),
        lot : new FormControl(this.curAnimal.lot),
        sex : new FormControl(this.curAnimal.sex),
        breed : new FormControl(this.curAnimal.breed),
        class : new FormControl(this.curAnimal.class),
        category : new FormControl(this.curAnimal.category),
        birth : new FormControl(this.curAnimal.birth),
        age : new FormControl(this.curAnimal.age),
        sire : new FormControl(this._getParentById(this.curAnimal.sire)),
        dam : new FormControl(this._getParentById(this.curAnimal.dam)),
        obs : new FormControl(this.curAnimal.obs),
      })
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
