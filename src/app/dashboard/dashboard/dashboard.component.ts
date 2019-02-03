import { Component, OnInit, OnChanges } from '@angular/core';

import { dashboardItems } from '../../core/config/dashboard-items'
import { DashboardService } from '../../core/services/dashboard.service'

import { CattleInfoData } from '../../core/models/cattle-info.model'

@Component({
  selector: 'gadm-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit, OnChanges {

  public dashboardItems:CattleInfoData[]

  constructor(private dashboard: DashboardService) { }

  ngOnInit() {
    this.dashboardItems= this.dashboard.updatedDahsboard()
  }

  ngOnChanges() {
    this.dashboardItems= this.dashboard.updatedDahsboard()
  }

}
