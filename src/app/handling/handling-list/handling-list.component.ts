import { Component, OnInit, Input,ViewChild, ElementRef } from '@angular/core';
import { FormControl } from '@angular/forms';
import { debounceTime } from 'rxjs/operators';

import { MatPaginator, MatTableDataSource, MatSort } from '@angular/material';
import { SelectionModel } from '@angular/cdk/collections';
import { Router } from '@angular/router'

import { Mount, Birth } from 'src/app/core/models/events.model'

import { mountColumns, birthColumns } from '../../core/config/handling-lists-config'

@Component({
  selector: 'gadm-handling-list',
  templateUrl: './handling-list.component.html',
  styleUrls: ['./handling-list.component.scss']
})
export class HandlingListComponent implements OnInit {

  constructor(private router: Router) { }


  //data table variables
  columns: any[]
  columnValues: string[]
  dataSource = new MatTableDataSource<Mount|Birth>()
  selection = new SelectionModel<Mount|Birth>(true, []);

  //filter variables for filter function
  filterForm: any = {}
  filterValues: any = {}

  @ViewChild(MatPaginator) paginator: MatPaginator;
  @ViewChild(MatSort) sort: MatSort;

  @Input() handlings: any[]
  @Input() tableType: 'mount'| 'birth'

  ngOnInit() {

    if(this.tableType === 'birth'){
      this.columns = birthColumns
    } else {
      this.columns = mountColumns
    }

    this.handlings.map(
      handling => {
        if(handling.sire) handling.sireName = handling.sire.name
        if(handling.dam) handling.damName = handling.dam.name
        if(handling.calf) handling.calfName = handling.calf.name
      }
    )

    this.dataSource.data = this.handlings
    this.dataSource.filterPredicate = this.tableFilter();
    this.dataSource.paginator = this.paginator
    this.dataSource.sort = this.sort

    this.columnValues = this.columns.map(column => column.value)

    //
    this.columns.map(column => {
      this.filterValues[column.value] = ''
      this.filterForm[column.value] = new FormControl('')
      this.filterForm[column.value].valueChanges.pipe(debounceTime(300)).subscribe(
        (value: string) => {
          this.filterValues[column.value] = value;
          this.dataSource.filter = JSON.stringify(this.filterValues)
        }
      )
    })

    this.columnValues.unshift('actions')
  }

  ngOnChange(){
    this.ngOnInit()
  }

  /** Whether the number of selected elements matches the total number of rows. */
  isAllSelected() {
    const numSelected = this.selection.selected.length;
    const numRows = this.dataSource.filteredData.length;
    return numSelected === numRows;
  }

  /** Selects all rows if they are not all selected; otherwise clear selection. */
  masterToggle() {
    this.isAllSelected() ?
    this.selection.clear() :
    this.dataSource.filteredData.forEach(row => this.selection.select(row));
  }

  // opens animal detail page
  openDetail(element: Mount | Birth){
    if(this.tableType === 'mount'){
      // this.router.navigate(['/sire-detail/',element.id])
    } else {
      console.log(element.id)
      // this.router.navigate(['/animal-detail/',element.id])
    }
  }

  tableFilter(): (data: any, filtersJson: string) => boolean {
    let filterFunction = function(data: any, filtersJson: string): boolean {
      const matchFilter = [];
      var matchColFilter = [];
      const filters = JSON.parse(filtersJson);

      Object.keys(filters).map((key) => {
        // check for null values!
        matchColFilter=[]
        let val = data[key] === null || data[key] === undefined ? '' : String(data[key]);
        // check all values comma-separated
        filters[key].trim().toLowerCase().split(',').forEach((filter: string) => {
          matchColFilter.push(val.toLowerCase().includes(filter.trim()));
        })
        matchFilter.push(matchColFilter.some(Boolean));
      });

      // Choose one
      return matchFilter.every(Boolean); // AND condition
      // return matchFilter.some(Boolean); // OR condition
    }
    return filterFunction;
  }


}
