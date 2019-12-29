import { Component, OnInit, Input } from '@angular/core';
import 'moment/locale/pt-br';

import { CattleInfoMetricsData, CattleInfoData } from '../../core/models/cattle-info.model'


@Component({
  selector: 'gadm-cattle-info',
  templateUrl: './cattle-info.component.html',
  styleUrls: ['./cattle-info.component.scss']
})
export class CattleInfoComponent implements OnInit {

  @Input() cattleInfo: CattleInfoData
  activeMetric: CattleInfoMetricsData

  constructor() { }

  ngOnInit() {
    this.activeMetric = this.cattleInfo.activeMetric.getValue()
  }

  logE(e){
    console.log(e)
  }

  emitMetric(metric){
    this.cattleInfo.activeMetric.next(metric)
    this.activeMetric = this.cattleInfo.activeMetric.getValue()
  }

  emitSummarizeBy(summarizeBy){
    this.activeMetric = {...this.activeMetric, summarizeBy}
    this.cattleInfo.activeMetric.next(this.activeMetric)
  }


}
