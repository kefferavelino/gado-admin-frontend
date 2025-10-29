import { Component, EventEmitter, OnInit, OnDestroy, Input, Output, ViewEncapsulation } from '@angular/core';
import { UntypedFormControl, UntypedFormGroup } from '@angular/forms';
import { DatePipe, CurrencyPipe, DecimalPipe
} from '@angular/common'

import { Subscription } from 'rxjs'
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';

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
    ],
    standalone: false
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

  filterForm: UntypedFormGroup

  ngOnInit() {
    this.displayedColumns = ['actions', ...this.columns.map((column: any) => column.value)]

    let filterGroup = {}

    //initialize filterForm for each column
    this.columns.map((column: any) => {
      filterGroup[column.value] = new UntypedFormControl('')
    })
    this.filterForm = new UntypedFormGroup(filterGroup)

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
    this.filterSubscription?.unsubscribe()
  }

  emitItem(item: any) {
    this.detail.emit(item)
  }

  _resolv(path: string, obj: any) {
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

  //DEBUGGING TOOLS
  logSel(){
    console.log(this.selection.selected)
  }
  logCell(cell: any){
    console.log(cell)
  }

}
