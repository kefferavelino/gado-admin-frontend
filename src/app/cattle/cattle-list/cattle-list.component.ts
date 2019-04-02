import { Component, OnInit, Input,ViewChild, ElementRef } from '@angular/core';
import { FormControl } from '@angular/forms';
import { debounceTime } from 'rxjs/operators';

import { MatPaginator, MatTableDataSource, MatSort } from '@angular/material';
import { SelectionModel } from '@angular/cdk/collections';
import { Router } from '@angular/router'

import { Animal, Sire } from 'src/app/core/models/animal.model'

import { cattleColumns, siresColumns } from '../../core/config/cattle-lists-config'


@Component({
  selector: 'gadm-cattle-list',
  templateUrl: './cattle-list.component.html',
  styleUrls: ['./cattle-list.component.scss']
})
export class CattleListComponent implements OnInit {

  constructor(private router: Router) { }

  columns: any[]
  columnValues: string[]
  dataSource = new MatTableDataSource<Animal|Sire>()
  selection = new SelectionModel<Animal|Sire>(true, []);

  filterForm: any = {}
  filterValues: any = {}


  @ViewChild(MatPaginator) paginator: MatPaginator;
  @ViewChild(MatSort) sort: MatSort;
  @ViewChild('TABLE',{ read: ElementRef }) table: ElementRef;

  @Input() cattle: Animal[] | Sire[]
  @Input() tableType: 'cattle'| 'sires' = 'cattle'

  ngOnInit() {

    if(this.tableType === 'sires'){
      this.columns = siresColumns
    } else {
      this.columns = cattleColumns
    }

    this.dataSource.data = this.cattle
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
    const numRows = this.dataSource.data.length;
    return numSelected === numRows;
  }

  /** Selects all rows if they are not all selected; otherwise clear selection. */
  masterToggle() {
    this.isAllSelected() ?
    this.selection.clear() :
    this.dataSource.filteredData.forEach(row => this.selection.select(row));
  }


  exConsole():void {
    console.log(this.selection.selected)
  }

  openDetail(element: Animal | Sire){
    if(this.tableType === 'sires'){
      this.router.navigate(['/sire-detail/',element.id])
    } else {
      this.router.navigate(['/animal-detail/',element.id])
    }
  }

  applyFilter(filterValue: string) {
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }

  tableFilter(): (data: any, filtersJson: string) => boolean {
    let filterFunction = function(data: any, filtersJson: string): boolean {
      const matchFilter = [];
      const filters = JSON.parse(filtersJson);

      Object.keys(filters).map((key) => {
        // check for null values!
        const val = data[key] === null ? '' : data[key];
        matchFilter.push(val.toLowerCase().includes(filters[key].toLowerCase()));
      });

      // Choose one
      return matchFilter.every(Boolean); // AND condition
      // return matchFilter.some(Boolean); // OR condition
    }
    return filterFunction;
  }
}
