import { Component, OnInit, ViewChild } from '@angular/core';
import { Observable  } from 'rxjs'
import { map, combineLatest } from 'rxjs/operators';
import { ActivatedRoute } from '@angular/router';

import * as XLSX from 'xlsx';

import { HandlingListComponent } from '../handling-list/handling-list.component'

import { Mount, Birth } from '../../core/models/events.model'
import { Animal, Sire } from '../../core/models/animal.model'
import { EventsService } from '../../core/services/events.service'
import { CattleService } from '../../core/services/cattle.service'

import { handlingToolbarButtons } from '../../core/config/handling-lists-config'


@Component({
  selector: 'gadm-handling',
  templateUrl: './handling.component.html',
  styleUrls: ['./handling.component.scss']
})
export class HandlingComponent implements OnInit {

  constructor(private eventsService: EventsService,
              private cattleService: CattleService,
              private route: ActivatedRoute) { }

  list$: Observable<Mount[]> | Observable<Birth[]>
  buttons: any[] = handlingToolbarButtons
  tableType: 'mount' | 'birth'

  @ViewChild(HandlingListComponent) handlingList: HandlingListComponent

  ngOnInit() {
    this.route.url.subscribe(url => {
      let curUrl = url.toString()

      if(curUrl == 'mounts') {
        this.tableType = 'mount'
        this.list$ = this.eventsService.mounts$
      }

      else if (curUrl == 'calvings') {
        this.tableType = 'birth'
        this.list$ = this.eventsService.births$
      }

      else {

      }
    })
  }

  logSelection(){
    console.log(this.handlingList.selection.selected)
  }

  exportAsExcel(){
    console.log('excel')
    const ws: XLSX.WorkSheet=XLSX.utils.json_to_sheet (this.handlingList.selection.selected);
    const wb: XLSX.WorkBook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Gado');
    /* save to file */
    XLSX.writeFile(wb, 'Gado.xlsx');
  }


}
