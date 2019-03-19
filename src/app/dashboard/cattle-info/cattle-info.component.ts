import { Component, OnInit, Input } from '@angular/core';

import { Observable } from 'rxjs'

import 'moment/locale/pt-br';

import { CattleInfoIndexData,CattleInfoChartData } from '../../core/models/cattle-info.model'


@Component({
  selector: 'gadm-cattle-info',
  templateUrl: './cattle-info.component.html',
  styleUrls: ['./cattle-info.component.scss']
})
export class CattleInfoComponent implements OnInit {

  //currentNow: string = '2018-01-12'
  @Input() cattleIndexes: Observable<CattleInfoIndexData[]>
  @Input() cattleCharts: Observable<CattleInfoChartData[]>

  constructor() { }

  ngOnInit() {

  }


}
