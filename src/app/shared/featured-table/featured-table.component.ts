import { Component, EventEmitter, OnInit, OnDestroy, Input, Output } from '@angular/core';

import { Subscription } from 'rxjs'
import { SelectionModel } from '@angular/cdk/collections';

import { PaginatorService } from '../../core/services/paginator.service'

@Component({
  selector: 'gadm-featured-table',
  templateUrl: './featured-table.component.html',
  styleUrls: ['./featured-table.component.scss']
})
export class FeaturedTableComponent implements OnInit, OnDestroy {

  constructor() { }

  selection = new SelectionModel<any>(true, []);

  @Input() list: PaginatorService
  @Input() columns: any
  @Input() data: any[]


  @Output() detail = new EventEmitter<any>()

  displayedColumns: string[]
  dataSourceSubscription: Subscription


  ngOnInit() {
    this.displayedColumns = ['actions', ...this.columns.map(column => column.value)]
  }

  ngOnDestroy(){
  }

  emitItem(item) {
    this.detail.emit(item)
  }

  logCell(cell){
    //console.log(cell)
  }

  _resolv(path, obj) {
    var properties = Array.isArray(path) ? path : path.split('.')
    return properties.reduce((prev, curr) => prev && prev[curr], obj)
  }

/** Whether the number of selected elements matches the total number of rows. */
isAllSelected() {
  const numSelected = this.selection.selected.length;
  const numRows = this.data.length;
  return numSelected == numRows;
}

/** Selects all rows if they are not all selected; otherwise clear selection. */
masterToggle() {
  this.isAllSelected() ?
      this.selection.clear() :
      this.data.forEach(row => this.selection.select(row));
}

addData(){
  this.list.more(3)
}

logSel(){
  console.log(this.selection.selected)
}

}
