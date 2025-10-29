import { Component, OnInit, OnChanges } from '@angular/core';
import { FarmService } from 'src/app/core/services/farm.service'
import { DashboardService } from '../dashboard.service'

import { CattleInfoData, MarketInfoData } from '../../core/models/cattle-info.model'

@Component({
    selector: 'gadm-dashboard',
    templateUrl: './dashboard.component.html',
    styleUrls: ['./dashboard.component.scss'],
    standalone: false
})
export class DashboardComponent implements OnInit, OnChanges {

  public dashboardItems: CattleInfoData[]
  public marketInfo: MarketInfoData[]
  public test: number;

  constructor(private dashboard: DashboardService,
              private farm: FarmService) { }

  ngOnInit() {
    this.dashboardItems= this.dashboard.updatedDashboard
    this.marketInfo = this.dashboard.updatedMarketInfo
  }

  ngOnChanges() {
  }

}
