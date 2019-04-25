import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router'
import { FormControl, FormGroup } from '@angular/forms';
import { Subscription } from 'rxjs'
import { combineLatest, map } from 'rxjs/operators';

import { Animal, Sire } from 'src/app/core/models/animal.model'

import { CattleService } from '../../core/services/cattle.service'

@Component({
  selector: 'gadm-sire-detail',
  templateUrl: './sire-detail.component.html',
  styleUrls: ['./sire-detail.component.scss']
})
export class SireDetailComponent implements OnInit, OnDestroy {

  cattleSubscription: Subscription

  currentID: string
  curAnimal: Sire

  sires: Sire[]
  animalForm: FormGroup

  constructor(private cattleService: CattleService,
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

      //initialize forms
      this.animalForm = new FormGroup({
        id : new FormControl(this.curAnimal.id),
        breederId : new FormControl(this.curAnimal.breederId),
        name : new FormControl(this.curAnimal.name),
        breed : new FormControl(this.curAnimal.breed),
        breeder : new FormControl(this.curAnimal.breeder),
        source : new FormControl(this.curAnimal.source),
        birth : new FormControl(this.curAnimal.birth),
        obs : new FormControl(this.curAnimal.obs)
      })
    })
  }

  ngOnDestroy(){
    this.cattleSubscription.unsubscribe
  }

  nav_before():void{
    var nextId: string

     nextId = this.sires[this.sires.indexOf(this.curAnimal) - 1].id
     this.router.navigate(['/sire-detail/', nextId])
  }

  nav_next():void{
    var nextId: string
    nextId = this.sires[this.sires.indexOf(this.curAnimal) + 1].id
    this.router.navigate(['/sire-detail/', nextId])
  }

  navExit(): void{
    this.router.navigate(['/sires'])
  }

  refresh(): void{

  }

  save(): void{
    console.log(this.animalForm.value)
  }
}
