import { Component, OnInit, Input, ViewChild } from '@angular/core';
import { Observable, BehaviorSubject, of } from 'rxjs'
import { mergeMap, startWith } from 'rxjs/operators'

import { ModalComponent } from 'src/app/shared/modal/modal.component'
import { DashboardService } from '../dashboard.service'

import { MarketInfoData, CattleInfoChartData } from '../../core/models/cattle-info.model'
import { chartTypes } from '../../core/config/dashboard-items'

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
      mergeMap(metric => {
        return this.dashboard.getCommodityPriceEvolution(metric.dataSource, metric.span, metric.granularitty).pipe(
          mergeMap(chart => {
            return of([
              this._getLabels(chart),
              this._getDataSet(chart)
            ])
          }),
          startWith([undefined, undefined])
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
          chartColors: {
            backgroundColor: this.dashboard.colorsDictionary[metric.color],
            borderColor: this.dashboard.colorsDictionary[metric.color],
            fill: true,
          }        }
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

  private _getLabels(backendData){
    console.log(backendData)
    return backendData.values.map(val => val.date)
  }

  private _getDataSet(backendData) {
    return [{'data': backendData.values.map(val => val.value)}]
  }

}
