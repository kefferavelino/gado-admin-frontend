import { Component, OnInit } from '@angular/core';
import { Observable } from 'rxjs'
import { map } from 'rxjs/operators';

import { ActivatedRoute } from '@angular/router';

import { Animal } from '../../core/models/animal.model'
import { CattleService } from '../../core/services/cattle.service'
import { DbService } from '../../core/services/db.service'

@Component({
  selector: 'gadm-cattle',
  templateUrl: './cattle.component.html',
  styleUrls: ['./cattle.component.scss']
})
export class CattleComponent implements OnInit {

  constructor(private db: DbService,
              private route: ActivatedRoute) { }

  cattle$: Observable<Animal[]>

  ngOnInit() {
    this.route.url.subscribe(url => {
      let curUrl = url.toString()
      if( curUrl == 'cattle-active') {
        this.cattle$ = this.db.cattle$.pipe(
          map(cattle => cattle.filter(
            animal => animal.active === true
          ))
        )
      }
      else {
        this.cattle$ = this.db.cattle$
      }
    })

  }


}
