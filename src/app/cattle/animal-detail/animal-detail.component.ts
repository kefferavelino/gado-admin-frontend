import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router'
import { Observable } from 'rxjs'
import { combineLatest, map } from 'rxjs/operators';

import { Animal } from 'src/app/core/models/animal.model'

import { DbService } from '../../core/services/db.service'

@Component({
  selector: 'gadm-animal-detail',
  templateUrl: './animal-detail.component.html',
  styleUrls: ['./animal-detail.component.scss']
})
export class AnimalDetailComponent implements OnInit {

  currentID: string
  curAnimal: Animal
  cattle: Animal[]

  constructor(private db: DbService,
              private router: Router,
              private route: ActivatedRoute) { }

  ngOnInit() {
    this.route.params.pipe(
      combineLatest(this.db.cattle$),
      map(([params, cattle])=>{
        this.currentID = params.id
        return cattle.filter(animal => animal.id === params.id)
      })
    ).subscribe(animal => {
      this.curAnimal = animal[0]
    })

    this.db.cattle$.subscribe(cattle => this.cattle = cattle)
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

}
