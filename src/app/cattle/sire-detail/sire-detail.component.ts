import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router'
import { Observable } from 'rxjs'
import { combineLatest, map } from 'rxjs/operators';

import { Sire } from 'src/app/core/models/animal.model'

import { DbService } from '../../core/services/db.service'

@Component({
  selector: 'gadm-sire-detail',
  templateUrl: './sire-detail.component.html',
  styleUrls: ['./sire-detail.component.scss']
})
export class SireDetailComponent implements OnInit {

  currentID: string
  curAnimal: Sire
  curAnimalstring: string

  constructor(private db: DbService,
              private router: Router,
              private route: ActivatedRoute) { }

  ngOnInit() {
    this.route.params.pipe(
      combineLatest(this.db.sires$),
      map(([params, cattle])=>{
        this.currentID = params.id
        return cattle.filter(animal => animal.id === params.id)
      })
    ).subscribe(animal => {
      this.curAnimal = animal[0]
      this.curAnimalstring = JSON.stringify(this.curAnimal, null, 4)
      console.log(animal[0])
    })
  }

}
