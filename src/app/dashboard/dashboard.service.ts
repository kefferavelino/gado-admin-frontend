import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject } from 'rxjs'
import { map, retry, switchMap, startWith, tap } from 'rxjs/operators'

import { dashboardItems, chartTypes, marketInfo } from '../core/config/dashboard-items'
import * as moment from 'moment'

import { CattleInfoData, CattleInfoMetricsData, MarketInfoData } from '../core/models/cattle-info.model'

import { API_URI } from 'src/environments/environment'

@Injectable({
  providedIn: 'root'
})

export class DashboardService {

  private colors = ['color1', 'color2', 'color3', 'color4', 'color0', ]
  private colorsDictionary = {
    color1: '#114B5F',
    color2: '#1A936F',
    color3: '#88D498',
    color4: '#C6DABF',
    color5: '#F3E9D2',
    color0: '#222d32',
  }

  constructor(private http: HttpClient) { }

  get updatedMarketInfo(): MarketInfoData[] {
    return marketInfo.map(info => {
      info.value = this.getCommodityPrice(info.dataSource).pipe(map(res => res.price))
      info.trend = this.getCommodityPrice(info.dataSource).pipe(map(res => res.trend))
      return info
    })
  }

  get updatedDashboard(): CattleInfoData[] {

    let dash = dashboardItems
    dash = dash.map(section => {

      section.metrics = section.metrics.map((metric, i, arr) => {
        metric.value = this.getMetrics(metric.dataSource)
        metric.color = this.colors[i%5]
        metric.active = i === 0
        return metric
      })

      section.activeMetric = new BehaviorSubject<CattleInfoMetricsData>(section.metrics[0])

      const baseHistChart = chartTypes.evolutionChart
      const baseSumChart = chartTypes.summaryChart
      const histDataSource = `${section.metrics[0].dataSource}-evolution`
      const sumDataSource = `${section.metrics[0].dataSource}-summary`

      section.charts = [
        {
          title: 'Historico',
          dataSource: histDataSource,
          dataSourceType: 'evolutionChart',
          chartLabels: section.activeMetric.pipe(
            switchMap(value => this._getDateLabels(this.getCharts(`${value.dataSource}-evolution`)))
          ),
          chartDataSets: section.activeMetric.pipe(
            switchMap(value => this._getDataSet(this.getCharts(`${value.dataSource}-evolution`)))
          ),
          ...baseHistChart,
          chartColors: [{backgroundColor: '#114B5F'}]
        },
        {
          title: 'Detalhado',
          dataSource: sumDataSource,
          dataSourceType: 'summaryChart',
          chartLabels: section.activeMetric.pipe(
            switchMap(value => this._getLabels(this.getCharts(`${value.dataSource}-summary`, value.date, value.summarizeBy)))
          ),
          chartDataSets: section.activeMetric.pipe(
            switchMap(value => this._getDataSet(this.getCharts(`${value.dataSource}-summary`, value.date, value.summarizeBy)))
          ),
          ...baseSumChart
        },
      ]

      return section
    })

    return dash
  }

  getMetrics(dataType:string, date?: string): Observable<any>{
    const updDate = date ?? moment().format('YYYY-MM-DD')
    return this.http.get(`${API_URI}metrics/${dataType}?date=${updDate}`).pipe(retry(3))
  }

  getCharts(dataType:string, date?: string, summarizeBy?:string): Observable<any>{
    date = date ?? moment().format('YYYY-MM-DD')
    return summarizeBy
      ? this.http.get(`${API_URI}charts/${dataType}?date=${date}&summarize=${summarizeBy}`).pipe(retry(3))
      : this.http.get(`${API_URI}charts/${dataType}?date=${date}`).pipe(retry(3))
  }

  getCommodityPrice(commodity: string): Observable<any>{
    return this.http.get(`${API_URI}market/${commodity}`).pipe(retry(3))
  }

  getCommodityPriceEvolution(commodity: string, span?: string, granularity?: number): Observable<any>{
    span = span ?? '1 month'
    granularity = granularity ?? 20
    return this.http.get(`${API_URI}market/${commodity}/evolution?span=${span}&granularity=${granularity}`).pipe(retry(3))
  }

  private _getLabels(backendData: Observable<any>): Observable<any>{
    return backendData.pipe(
      map(data => {
        return {'labels': Object.keys(data)}
      })
    )
  }
  private _getDateLabels(backendData: Observable<any>): Observable<any>{
    return backendData.pipe(
      map(data => {
        return {'labels': Object.keys(data).map(date => moment(date).format('L'))}
      })
    )
  }

  private _getDataSet(backendData: Observable<any>): Observable<any[]>{
    return backendData.pipe(
      map(data => {
        return [{'data': Object.values(data)}]
      })
    )
  }
}
