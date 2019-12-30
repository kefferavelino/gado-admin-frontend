import { Component, OnInit, Input, ViewChild } from '@angular/core';
import { Observable, BehaviorSubject, combineLatest } from 'rxjs'
import { map, switchMap } from 'rxjs/operators'

import { ModalComponent } from 'src/app/shared/modal/modal.component'
import { DashboardService } from '../dashboard.service'

import { MarketInfoData, CattleInfoChartData } from '../../core/models/cattle-info.model'
import { chartTypes } from '../../core/config/dashboard-items'

import * as moment from 'moment'

@Component({
  selector: 'gadm-market-info',
  templateUrl: './market-info.component.html',
  styleUrls: ['./market-info.component.scss']
})
export class MarketInfoComponent implements OnInit {

  @Input() marketInfo: MarketInfoData[]
  activeMetric: BehaviorSubject<any>
  @ViewChild('marketModal', {static: false}) marketModal: ModalComponent
  activeChart: Observable<CattleInfoChartData>


  colors = ['color1', 'color2', 'color3', 'color4', 'color0', ]

  constructor(private dashboard: DashboardService) { }

  ngOnInit() {
    this.activeMetric = new BehaviorSubject(this.marketInfo[0])

    this.activeChart = this.activeMetric.pipe(
      switchMap(metric => {
        return combineLatest(
          this._getDateLabels(this.dashboard.getCommodityPriceEvolution(metric.dataSource, metric.span, metric.granularitty)),
          this._getDataSet(this.dashboard.getCommodityPriceEvolution(metric.dataSource, metric.span, metric.granularitty))
        )
      },
      (metric, [labels, datasets]) => {
        return {
          ...chartTypes.evolutionChart,
          title: metric.title,
          dataSource: metric.dataSource,
          dataSourceType: 'evolutionChart',
          chartLabels: labels,
          chartDataSets: datasets,
          chartColors: [{backgroundColor: this.dashboard.colorsDictionary[metric.color]}]
        }
      })
    )
  }

  logE(e){
    console.log(e)
  }

  emitMetric(metric){
    const span = this.activeMetric.getValue().span
    this.activeMetric.next({...metric, span})
    this.marketModal.show()
  }

  emitSpan(span){
    this.activeMetric.next({...this.activeMetric.getValue(), span})
  }

  private _getDateLabels(backendData: Observable<any>): Observable<any>{
    return backendData.pipe(
      map(data => {
        const dates = data.values.map(val => moment(val.date).format('L'))
        return dates
      })
    )
  }

  private _getDataSet(backendData: Observable<any>): Observable<any[]>{
    return backendData.pipe(
      map(data => {
        const values = [{'data': data.values.map(val => val.value)}]
        return values
      })
    )
  }

}
