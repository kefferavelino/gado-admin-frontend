import { Component, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import * as XLSX from 'xlsx';

import { FeaturedTableComponent } from 'src/app/shared/featured-table/featured-table.component'

import { PaginatorService } from '../../core/services/paginator.service'
import { BirthsService } from '../births.service'
import { MountsService } from '../mounts.service'
import { WeaningsService } from '../weanings.service'
import { LayoutService } from '../../core/services/layout.service'


import { handlingToolbarButtons, mountColumns, birthColumns, weaningColumns } from '../../core/config/handling-lists-config'


@Component({
  selector: 'gadm-handling',
  templateUrl: './handling.component.html',
  styleUrls: ['./handling.component.scss']
})
export class HandlingComponent implements OnInit {

  constructor(private mounts: MountsService,
              private births: BirthsService,
              private weanings: WeaningsService,
              private layoutService: LayoutService,
              private route: ActivatedRoute) { }

  list: PaginatorService
  buttons: any[] = handlingToolbarButtons
  columns: any

 @ViewChild(FeaturedTableComponent) handlingList: FeaturedTableComponent

  ngOnInit() {
    this.route.url.subscribe(url => {
      let curUrl = url.toString()

      if(curUrl == 'mounts') {
        if(!this.mounts.data) this.mounts.init('date', {limit: 20, direction: 'desc'})
        else this.mounts.reset('date', {limit: 20, direction: 'desc'})
        this.list = this.mounts
        this.columns = mountColumns
      }

      else if (curUrl == 'calvings') {
        if(!this.births.data) this.births.init('date', {limit: 20, direction: 'desc'})
        else this.births.reset('date', {limit: 20, direction: 'desc'})
        this.list = this.births
        this.columns = birthColumns
      }

      else if (curUrl == 'weanings') {
        if(!this.weanings.data) this.weanings.init('date', {limit: 20, direction: 'desc'})
        else this.weanings.reset('date', {limit: 20, direction: 'desc'})
        this.list = this.weanings
        this.columns = weaningColumns
      }

      else {

      }
    })

    this.layoutService.scroll.subscribe(e => {
      if(e == 'bottom') this.list.more(5)
    })
  }

  logSelection(){
    console.log(this.handlingList.selection.selected)
  }

  log(e){
    console.log(e)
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
