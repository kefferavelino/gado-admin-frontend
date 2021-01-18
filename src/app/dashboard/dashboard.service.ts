import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, BehaviorSubject, of } from 'rxjs'
import { map, retry, mergeMap, distinctUntilChanged, tap, startWith, shareReplay } from 'rxjs/operators'

import { dashboardItems, chartTypes, marketInfo } from '../core/config/dashboard-items'
import * as moment from 'moment'

import { CattleInfoMetricsData } from '../core/models/cattle-info.model'

import { FarmService } from 'src/app/core/services/farm.service';

import { API_URI } from 'src/environments/environment'

@Injectable({
  providedIn: 'root'
})

export class DashboardService {

  private colors = ['color1', 'color2', 'color3', 'color4', 'color0', ]
  public colorsDictionary = {
    color1: '#114B5F',
    color2: '#1A936F',
    color3: '#88D498',
    color4: '#C6DABF',
    color5: '#F3E9D2',
    color0: '#222d32',
  }
  private queryProperties = this.farmService.visibleFarms.join(',')


  constructor(private http: HttpClient,
              private farmService: FarmService) { }

  public updatedMarketInfo =  marketInfo.map((info, i) => {
    info.value = this.getCommodityPrice(info.dataSource).pipe(map(res => res.price), shareReplay(1))
    info.trend = this.getCommodityPrice(info.dataSource).pipe(map(res => res.trend), shareReplay(1))
    info.color = this.colors[i%5]
    return info
  })


  public updatedDashboard = dashboardItems.map(section => {

    section.metrics = section.metrics.map((metric, i) => {
      metric.value = this.getMetrics(metric.dataSource).pipe(shareReplay(1),)
      metric.color = this.colors[i%5]
      metric.active = i === 0
      metric.summarizeBy = 'breed'
      return metric
    })
    section.activeMetric = new BehaviorSubject<CattleInfoMetricsData>(section.metrics[0])
    section.charts = [
      //history chart
      section.activeMetric.pipe(
        distinctUntilChanged((cur, next) => cur.dataSource === next.dataSource && cur.span === next.span),
        mergeMap(metric => {
          return this.getCharts(`${metric.dataSource}-evolution`, undefined, undefined, metric.span).pipe(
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
            title: 'Historico',
            dataSource: metric.dataSource,
            dataSourceType: 'evolutionChart',
            chartLabels: labels,
            chartDataSets: datasets,
            chartColors: [{backgroundColor: this.colorsDictionary[metric.color]}]
          }
        }),
        shareReplay(1),
      ),

      //summary chart
      section.activeMetric.pipe(
        distinctUntilChanged((cur, next) => cur.dataSource === next.dataSource && cur.summarizeBy === next.summarizeBy),
        mergeMap(metric => {
          return this.getCharts(`${metric.dataSource}-summary`, metric.date, metric.summarizeBy).pipe(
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
            ...chartTypes.summaryChart,
            title: 'Detalhado',
            dataSource: metric.dataSource,
            dataSourceType: 'summaryChart',
            chartLabels: labels,
            chartDataSets: datasets,
          }
        }),
        shareReplay(1),
      ),
    ]
    return section
  })


  getMetrics(dataType:string, date?: string): Observable<any>{
    date = date ?? moment().format('YYYY-MM-DD')
    return this.http.get(`${API_URI}metrics/${dataType}?properties=${this.queryProperties}&date=${date}`).pipe(retry(3), shareReplay(1))
  }

  getCharts(dataType:string, date?: string, summarizeBy?:string, span?: string, granularity?:number): Observable<any>{
    date = date ?? moment().format('YYYY-MM-DD')
    span = span ?? '1 month'
    granularity = granularity ?? 10
    return summarizeBy
    ? this.http.get(`${API_URI}charts/${dataType}?properties=${this.queryProperties}&date=${date}&summarize=${summarizeBy}`).pipe(
      retry(3),
      map((chart:any) => {
        const {total, ...summaryChart} = chart
        return summaryChart
      }),
      shareReplay(1),

    )
    : this.http.get(`${API_URI}charts/${dataType}?properties=${this.queryProperties}&date=${date}&span=${span}`).pipe(retry(3), shareReplay(1))


  }

  getCommodityPrice(commodity: string): Observable<any>{
    return this.http.get(`${API_URI}market/${commodity}?properties=${this.queryProperties}`).pipe(retry(3), shareReplay(1))
  }

  getCommodityPriceEvolution(commodity: string, span?: string, granularity?: number): Observable<any>{
    span = span ?? '1 month'
    granularity = granularity ?? 20
    return this.http.get(`${API_URI}market/${commodity}/evolution?properties=${this.queryProperties}&span=${span}&granularity=${granularity}`).pipe(retry(3),shareReplay(1))
  }

  private _getLabels(backendData){
    return Object.keys(backendData)
  }

  private _getDateLabels(backendData){
    return Object.keys(backendData).map(date => moment(date).format('L'))
  }

  private _getDataSet(backendData) {
    return [{'data': Object.values(backendData)}]
  }
}
