import { Component, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

 import * as XLSX from 'xlsx';

import { FeaturedTableComponent } from 'src/app/shared/featured-table/featured-table.component'

import { PaginatorService } from '../../core/services/paginator.service'
import { LayoutService } from '../../core/services/layout.service'
import { SiresService } from '../sires.service'
import { CattleService } from '../cattle.service'

import { cattleToolbarButtons, siresToolbarButtons, cattleColumns, siresColumns } from '../../core/config/cattle-lists-config'


@Component({
  selector: 'gadm-cattle',
  templateUrl: './cattle.component.html',
  styleUrls: ['./cattle.component.scss']
})
export class CattleComponent implements OnInit {

  constructor(private cattle: CattleService,
              private sires: SiresService,
              private layoutService: LayoutService,
              private route: ActivatedRoute) { }

  list: PaginatorService
  buttons: any
  columns: any


  @ViewChild(FeaturedTableComponent) cattleList: FeaturedTableComponent

  ngOnInit() {

    this.route.url.subscribe(url => {
      let curUrl = url.toString()

      if(curUrl == 'active') {
        if(!this.cattle.data) this.cattle.init('id', {limit: 20, reverse: false})
        this.buttons = cattleToolbarButtons
        this.list = this.cattle
        this.columns = cattleColumns
      }

      else if (curUrl == 'inactive') {
        if(!this.cattle.data) this.cattle.init('id', {limit: 20, reverse: false})
        this.buttons = cattleToolbarButtons
        this.list = this.cattle
        this.columns = cattleColumns

      }

      else {
        if(!this.sires.data) this.sires.init('id', {limit: 20, direction: 'asc'})
        this.buttons = siresToolbarButtons
        this.list = this.sires
        this.columns = siresColumns

      }
    })

    this.layoutService.scroll.subscribe(e => {
      if(e == 'bottom') this.list.more(5)
    })

  }

  logSelection(){
    console.log(this.cattleList.selection.selected)
  }

  log(e){
    console.log(e)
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
