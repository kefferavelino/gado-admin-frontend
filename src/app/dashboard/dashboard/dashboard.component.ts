import { Component, OnInit, OnChanges } from '@angular/core';
import { FarmService } from 'src/app/core/services/farm.service'
import { DashboardService } from '../dashboard.service'

import { CattleInfoData, MarketInfoData } from '../../core/models/cattle-info.model'

@Component({
  selector: 'gadm-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit, OnChanges {

  public dashboardItems: CattleInfoData[]
  public marketInfo: MarketInfoData[]
  public test: number;

  constructor(private dashboard: DashboardService,
              private farm: FarmService) { }

  ngOnInit() {
    console.log(this.farm.activeFarm)
    console.log(this.farm.farms)
    this.dashboardItems= this.dashboard.updatedDashboard
    this.marketInfo = this.dashboard.updatedMarketInfo
  }

  ngOnChanges() {
  }

}
