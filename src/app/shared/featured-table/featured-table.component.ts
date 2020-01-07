import { Component, EventEmitter, OnInit, OnDestroy, Input, Output } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { DatePipe, CurrencyPipe, DecimalPipe
} from '@angular/common'

import { Subscription } from 'rxjs'
import { map, startWith, debounceTime, distinctUntilChanged } from 'rxjs/operators';

import { SelectionModel } from '@angular/cdk/collections';

import { PaginatorService } from '../../core/services/paginator.service'

@Component({
  selector: 'gadm-featured-table',
  templateUrl: './featured-table.component.html',
  styleUrls: ['./featured-table.component.scss'],
  providers: [
    DatePipe,
    CurrencyPipe,
    DecimalPipe
  ]
})
export class FeaturedTableComponent implements OnInit, OnDestroy {

  constructor() { }

  selection = new SelectionModel<any>(true, []);

  @Input() list: PaginatorService
  @Input() columns: any
  @Input() data: any[]

  @Output() detail = new EventEmitter<any>()

  displayedColumns: string[]
  filterSubscription: Subscription

  filterForm: FormGroup

  ngOnInit() {
    this.displayedColumns = ['actions', ...this.columns.map(column => column.value)]

    let filterGroup = {}

    //initialize filterForm for each column
    this.columns.map(column => {
      filterGroup[column.value] = new FormControl('')
    })
    this.filterForm = new FormGroup(filterGroup)

    //listen to filter valueChanges and filter list accordingly
    this.filterSubscription = this.filterForm.valueChanges.pipe(
      debounceTime(500),
      distinctUntilChanged(),
    ).subscribe(value => {
      let query = []
      for(let key in value){
        if(value[key] !== '') {
          const values = value[key].replace(/\s/g, '').split(',')
          query.push({
            fieldPath: key,
            opStr: '__regex',
            value: `/${values.join('|')}/i`,
          })
        }
      }
      this.list.filter(query)
    })


  }

  ngOnDestroy(){
    if(this.filterSubscription)this.filterSubscription.unsubscribe()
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

  logSel(){
    console.log(this.selection.selected)
  }

}
