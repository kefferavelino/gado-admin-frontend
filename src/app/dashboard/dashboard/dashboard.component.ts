import { Component, OnInit, OnChanges } from '@angular/core';

import { DashboardService } from '../../core/services/dashboard.service'

import { CattleInfoData } from '../../core/models/cattle-info.model'

@Component({
  selector: 'gadm-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit, OnChanges {

  public dashboardItems:CattleInfoData[]
  public test: number;

  constructor(private dashboard: DashboardService) { }

  ngOnInit() {
    this.dashboardItems= this.dashboard.updatedDashboard
  }

  ngOnChanges() {
    this.dashboardItems= this.dashboard.updatedDashboard
  }

}
