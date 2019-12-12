import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, combineLatest } from 'rxjs'
import { map, retry } from 'rxjs/operators'
import { dashboardItems, chartTypes } from '../core/config/dashboard-items'
import * as moment from 'moment'

import { CattleInfoData, CattleInfoIndexData } from '../core/models/cattle-info.model'

import { API_URI } from 'src/environments/environment'

@Injectable({
  providedIn: 'root'
})
export class DashboardService {

  constructor(private http: HttpClient) { }

  get updatedDashboard(): CattleInfoData[] {

    let dash = dashboardItems

    dash = dash.map(section => {

      section.indexes = section.indexes.map(index => {
        index.value = this.getMetrics(index.dataSource)
        return index
      })

      section.charts = section.charts.map(chart => {
        const baseChart = chartTypes[chart.dataSourceType]
        chart = {...baseChart, ...chart}
        chart.chartLabels = this._getLabels(this.getCharts(chart.dataSource))
        chart.chartDataSets = this._getDataSet(this.getCharts(chart.dataSource))
        return chart
      })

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

  private _getLabels(backendData: Observable<any>): Observable<any>{
    return backendData.pipe(
      map(data => {
        //console.log(Object.keys(data))
        return {'labels': Object.keys(data)}
      })
    )
  }

  private _getDataSet(backendData: Observable<any>): Observable<any[]>{
    return backendData.pipe(
      map(data => {
        //console.log([{'data': Object.values(data)}])
        return [{'data': Object.values(data)}]
      })
    )
  }
}
