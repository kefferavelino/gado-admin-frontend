import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs'

import { Animal } from '../../core/models/animal.model'
import { CattleService } from '../../core/services/cattle.service'
import { DbService } from '../../core/services/db.service'

@Component({
  selector: 'gadm-cattle',
  templateUrl: './cattle.component.html',
  styleUrls: ['./cattle.component.scss']
})
export class CattleComponent implements OnInit {

  constructor(private cattle: CattleService,
              private db: DbService) { }

  cattle$: Observable<Animal[]>

  ngOnInit() {

    this.cattle.cattle$('2018-01-01').subscribe(cattle => {
      cattle.filter(animal => animal.id === 'F0601-002405').forEach(animal => {
        this.db.births$.subscribe(
          births => console.log(this.cattle.lastBirth(animal, births, '2019-01-01'))
        )
      })
    })
  }


}
