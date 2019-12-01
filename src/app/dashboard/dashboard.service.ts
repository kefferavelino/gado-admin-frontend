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

    dash[0].indexes = combineLatest(dashboardItems[0].indexes, this.getCattleDash()).pipe(
      map(([index, live]) => {
        index[0].value = live.cattle
        index[1].value = live.adults
        index[2].value = live.dams
        index[3].value = live.mortality
        return index
      })
    )

    dash[1].indexes = combineLatest(dashboardItems[1].indexes, this.getDamsDash()).pipe(
      map(([index, live]) => {
        index[0].value = live.calfIntervalAvg
        index[1].value = live.firstCalvingAvg
        index[2].value = live.pregnancyRate
        index[3].value = live.abortRate
        return index
      })
    )

    dash[2].indexes = combineLatest(dashboardItems[2].indexes, this.getCalfDash()).pipe(
      map(([index, live]) => {
        index[0].value = live.calfCount
        index[1].value = live.birthRate
        index[2].value = live.weaningRate
        index[3].value = live.calfMortality
        return index
      })
    )

    dash[3].indexes = combineLatest(dashboardItems[3].indexes, this.getServiceDash()).pipe(
      map(([index, live]) => {
        index[0].value = live.damsIns
        index[1].value = live.serviceRate
        index[2].value = live.pregnancyRate
        index[3].value = live.insPerDam
        return index
      })
    )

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
}
