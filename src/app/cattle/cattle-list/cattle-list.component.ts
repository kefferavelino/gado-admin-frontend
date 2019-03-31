import { Component, OnInit, Input,ViewChild, ElementRef } from '@angular/core';
import { MatPaginator, MatTableDataSource, MatSort  } from '@angular/material';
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
  columnHeaders: string[]
  columnValues: string[]
  dataSource = new MatTableDataSource<Animal|Sire>()
  selection = new SelectionModel<Animal|Sire>(true, []);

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
    this.dataSource.paginator = this.paginator
    this.dataSource.sort = this.sort

    this.columnHeaders = this.columns.map(column => column.header)
    this.columnValues = this.columns.map(column => column.value)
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

}
