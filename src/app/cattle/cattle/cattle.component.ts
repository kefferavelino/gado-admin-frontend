import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs'
import { map } from 'rxjs/operators';

import { ActivatedRoute } from '@angular/router';

import { Animal, Sire } from '../../core/models/animal.model'
// import { CattleService } from '../../core/services/cattle.service'
import { DbService } from '../../core/services/db.service'

import { cattleToolbarButtons, siresToolbarButtons } from '../../core/config/cattle-lists-config'

@Component({
  selector: 'gadm-cattle',
  templateUrl: './cattle.component.html',
  styleUrls: ['./cattle.component.scss']
})
export class CattleComponent implements OnInit {

  constructor(private db: DbService,
              private route: ActivatedRoute) { }

  list$: Observable<Animal[]> | Observable<Sire[]>
  buttons: any[]
  tableType: 'cattle' | 'sires'

  ngOnInit() {
    this.route.url.subscribe(url => {
      let curUrl = url.toString()

      if(curUrl == 'cattle-active') {
        this.tableType = 'cattle'
        this.buttons = cattleToolbarButtons
        this.list$ = this.db.cattle$.pipe(
          map(cattle => cattle.filter(
            animal => animal.active === true
          ))
        )
      }

      else if (curUrl == 'cattle-inactive') {
        this.tableType = 'cattle'
        this.buttons = cattleToolbarButtons
        this.list$ = this.db.cattle$
      }

      else {
        this.tableType = 'sires'
        this.buttons = siresToolbarButtons
        this.list$ = this.db.sires$
      }
    })

  }


}
