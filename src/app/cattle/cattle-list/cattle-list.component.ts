import { Component, OnInit, Input,ViewChild, ElementRef } from '@angular/core';
import { FormControl } from '@angular/forms';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';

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



  //data table variables
  columns: any[]
  columnValues: string[]
  dataSource = new MatTableDataSource<Animal|Sire>()
  selection = new SelectionModel<Animal|Sire>(true, []);

  //filter variables for filter function
  filterForm: any = {}
  filterValues: any = {}

  @ViewChild(MatPaginator) paginator: MatPaginator;
  @ViewChild(MatSort) sort: MatSort;

  @Input() cattle: any[]
  @Input() tableType: 'cattle'| 'sires' = 'cattle'



  ngOnInit() {

    if(this.tableType === 'sires'){
      this.columns = siresColumns
    } else {
      this.columns = cattleColumns
      console.log(this.columns)
    }

    this.cattle.map(
      animal => {
        if(animal.age) animal.ageString = animal.age.toFixed(1)
        if(animal.birth) animal.birthDate = animal.birth.date
      }
    )

    this.dataSource.data = this.cattle
    this.dataSource.filterPredicate = this.tableFilter();
    this.dataSource.paginator = this.paginator
    this.dataSource.sort = this.sort

    this.columnValues = this.columns.map(column => column.value)

    //
    this.columns.map(column => {
      this.filterValues[column.value] = ''
      this.filterForm[column.value] = new FormControl('')
      this.filterForm[column.value].valueChanges.pipe(
          debounceTime(500),
          distinctUntilChanged()
        ).subscribe(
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
  openDetail(element: Animal | Sire){
    if(this.tableType === 'sires'){
      this.router.navigate(['/cattle/sire-detail/',element.id])
    } else {
      this.router.navigate(['/cattle/animal-detail/',element.id])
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
        const val = data[key] === null || !data[key] ? '' : data[key];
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
