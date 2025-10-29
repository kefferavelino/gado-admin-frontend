import { Component, OnInit, Input } from '@angular/core';
//import 'moment/locale/pt-br';

import { CattleInfoMetricsData, CattleInfoData } from '../../core/models/cattle-info.model'


@Component({
    selector: 'gadm-cattle-info',
    templateUrl: './cattle-info.component.html',
    styleUrls: ['./cattle-info.component.scss'],
    standalone: false
})
export class CattleInfoComponent implements OnInit {

  @Input() cattleInfo: CattleInfoData
  activeMetric: CattleInfoMetricsData

  private colorsDictionary = {
    color1: '#114B5F',
    color2: '#1A936F',
    color3: '#88D498',
    color4: '#C6DABF',
    color5: '#F3E9D2',
    color0: '#222d32',
  }

  constructor() { }

  ngOnInit() {
    this.activeMetric = this.cattleInfo.activeMetric.getValue()
  }

  logE(e){
    console.log(e)
  }

  emitMetric(metric){
    const summarizeBy = this.cattleInfo.activeMetric.getValue().summarizeBy
    const span = this.cattleInfo.activeMetric.getValue().span
    this.cattleInfo.activeMetric.next({...metric, span, summarizeBy})
    this.activeMetric = this.cattleInfo.activeMetric.getValue()
  }

  emitSummarizeBy(summarizeBy){
    this.activeMetric = {...this.activeMetric, summarizeBy}
    this.cattleInfo.activeMetric.next(this.activeMetric)
  }

  emitSpan(span){
    this.activeMetric = {...this.activeMetric, span}
    this.cattleInfo.activeMetric.next(this.activeMetric)
  }


}
