import { Component, OnInit, ViewChild } from '@angular/core';
import { Observable } from 'rxjs'
import { map } from 'rxjs/operators';
import { ActivatedRoute } from '@angular/router';

import * as XLSX from 'xlsx';

import { CattleListComponent } from '../cattle-list/cattle-list.component'

import { Animal, Sire } from '../../core/models/animal.model'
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

  @ViewChild(CattleListComponent) cattleList: CattleListComponent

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

  logSelection(){
    console.log(this.cattleList.selection.selected)
  }

  exportAsExcel(){
    console.log('excel')
    const ws: XLSX.WorkSheet=XLSX.utils.json_to_sheet (this.cattleList.selection.selected);
    const wb: XLSX.WorkBook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Gado');
    /* save to file */
    XLSX.writeFile(wb, 'Gado.xlsx');
  }


}
