import { Component, OnInit, Input } from '@angular/core';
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
  dtOptions: DataTables.Settings = {};
  @Input() cattle: Animal[] | Sire[]
  @Input() tableType: 'cattle'| 'sires' = 'cattle'

  ngOnInit() {

    if(this.tableType === 'sires'){
      this.columns = siresColumns
    } else {
      this.columns = cattleColumns
    }

    this.dtOptions = {
      pagingType: 'full_numbers',
      pageLength: 25,
      serverSide: false,
      processing: true,
      language: {
        processing:     "Processando...",
        search:         "Procurar:",
        lengthMenu:    "Exibir _MENU_ linhas",
        info:           "Exibindo linhas _START_ a _END_ de _TOTAL_ registros",
        infoEmpty:      "Exibindo linhas  0 a 0 de 0 registros",
        infoFiltered:   "(filtrado de _MAX_ linhas no total)",
        infoPostFix:    "",
        loadingRecords: "Carregando...",
        zeroRecords:    "Sem linhas para exibir",
        emptyTable:     "Tabela vazia",
        paginate: {
          first:      "Primeira",
          previous:   "Anterior",
          next:       "Seguinte",
          last:       "Última"
        },
      },
    };


  }

  exConsole(text:string) :void {
    console.log(text)
  }

  openDetail(element: Animal | Sire){
  if(this.tableType === 'sires'){
    this.router.navigate(['/sire-detail/',element.id])
  } else {
    this.router.navigate(['/animal-detail/',element.id])
  }
}



}
