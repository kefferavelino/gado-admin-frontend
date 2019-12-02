import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of, combineLatest } from 'rxjs'
import { map } from 'rxjs/operators'
import { dashboardItems } from '../core/config/dashboard-items'
import * as moment from 'moment'

import { CattleInfoData, CattleInfoIndexData } from '../core/models/cattle-info.model'

import { API_URI } from 'src/environments/environment'

@Injectable({
  providedIn: 'root'
})
export class DashboardService {

  constructor(private http: HttpClient) { }

  get updatedDashboard(): CattleInfoData[] {

    const dash = dashboardItems

    dash[0].indexes[0].value = this.getData('cattle-count')
    dash[0].indexes[1].value = this.getData('dams-count')
    dash[0].indexes[2].value = this.getData('adults-count')
    dash[0].indexes[3].value = this.getData('mortality')
    dash[1].indexes[0].value = this.getData('calf-interval')
    dash[1].indexes[1].value = this.getData('first-calving')
    dash[1].indexes[2].value = this.getData('pregnancy-rate')
    dash[1].indexes[3].value = this.getData('abort-rate')
    dash[2].indexes[0].value = this.getData('calf-count')
    dash[2].indexes[1].value = this.getData('birth-rate')
    dash[2].indexes[2].value = this.getData('weaning-rate')
    dash[2].indexes[3].value = this.getData('calf-mortality')
    dash[3].indexes[0].value = this.getData('dams-ins')
    dash[3].indexes[1].value = this.getData('service-rate')
    dash[3].indexes[2].value = this.getData('pregnancy-rate')
    dash[3].indexes[3].value = this.getData('ins-per-dam')

    return dash
  }

  getCattleDash(date?: string): Observable<any>{
    const updDate = date ?? moment().format('YYYY-MM-DD')
    return this.http.get(`${API_URI}dashboard/cattle?date=${updDate}`)
  }
  getDamsDash(date?: string): Observable<any>{
    const updDate = date ?? moment().format('YYYY-MM-DD')
    return this.http.get(`${API_URI}dashboard/dams?date=${updDate}`)
  }
  getCalfDash(date?: string): Observable<any>{
    const updDate = date ?? moment().format('YYYY-MM-DD')
    return this.http.get(`${API_URI}dashboard/calf?date=${updDate}`)
  }
  getServiceDash(date?: string): Observable<any>{
    const updDate = date ?? moment().format('YYYY-MM-DD')
    return this.http.get(`${API_URI}dashboard/service?date=${updDate}`)
  }

  getData(dataType:string, date?: string): Observable<any>{
    const updDate = date ?? moment().format('YYYY-MM-DD')
    return this.http.get(`${API_URI}dashboard/${dataType}?date=${updDate}`)
  }
}
