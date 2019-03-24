import { Component, OnInit, Input } from '@angular/core';


import { Animal } from 'src/app/core/models/animal.model'

@Component({
  selector: 'gadm-cattle-list',
  templateUrl: './cattle-list.component.html',
  styleUrls: ['./cattle-list.component.scss']
})
export class CattleListComponent implements OnInit {

  constructor() { }

  dtOptions: DataTables.Settings = {};
  @Input() cattle: Animal[]

  ngOnInit() {

    this.dtOptions = {
      pagingType: 'full_numbers',
      pageLength: 25,
      serverSide: false,
      processing: true,
      columns: [{ data: 'action' }, { data: 'handlingId' }, { data: 'sex' }, { data: 'birth' }, { data: 'age' }, { data: 'breed' }, { data: 'class' }, { data: 'lot' }]
    };
  }

  exConsole(text:string) :void {
    console.log(text)
  }



}
