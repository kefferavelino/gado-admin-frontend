import { Component, OnInit, Input, ViewChild } from '@angular/core';
import { Observable, BehaviorSubject } from 'rxjs'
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
  activeChart: CattleInfoChartData


  colors = ['color1', 'color2', 'color3', 'color4', 'color0', ]

  constructor(private dashboard: DashboardService) { }

  ngOnInit() {
    // this.activeMetric = new BehaviorSubject(this.marketInfo[0])
    // this.activeChart = {
    //   ...chartTypes.evolutionChart,
    //   title: this.activeMetric.getValue().title,
    //   dataSource: undefined,
    //   dataSourceType: 'evolutionChart',
    //   chartLabels: this.activeMetric.pipe(
    //     switchMap(value => this._getLabels(this.dashboard.getCommodityPriceEvolution(value.dataSource, value.span, value.granularitty)))
    //   ),
    //   chartDataSets: this.activeMetric.pipe(
    //     switchMap(value => this._getDataSet(this.dashboard.getCommodityPriceEvolution(value.dataSource, value.span, value.granularitty)))
    //   ),
    //   chartOptions: {
    //     scales: {
    //       yAxes: [{
    //         ticks:{
    //           beginAtZero: true
    //         }
    //       }],
    //       xAxes: [{
    //          categoryPercentage: 1.0,
    //          barPercentage: 1.0
    //      }]
    //     }
    //   },
    //   chartColors: [{backgroundColor: '#114B5F'}]
    // }
  }

  logE(e){
    console.log(e)
  }

  emitMetric(metric){
    this.activeMetric.next(metric)
    this.marketModal.show()
  }

  emitSpan(span){
    this.activeMetric.next({
      ...this.activeMetric.getValue(),
      span
    })
  }

  private _getLabels(backendData: Observable<any>): Observable<any>{
    return backendData.pipe(
      map(data => {
        const dates = {'labels': data.values.map(val => moment(val.date).format('L'))}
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
