import { Component, OnInit, OnChanges } from '@angular/core';
import { Observable } from 'rxjs'

import { dashboardItems } from '../../core/config/dashboard-items'
import { DashboardService } from '../../core/services/dashboard.service'
import { CattleService } from '../../core/services/cattle.service'

import { CattleInfoData } from '../../core/models/cattle-info.model'

@Component({
  selector: 'gadm-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit, OnChanges {

  public dashboardItems:CattleInfoData[]
  public test: number;

  constructor(private dashboard: DashboardService,
              private cattle: CattleService) { }

  ngOnInit() {
    this.dashboardItems= this.dashboard.updatedDahsboard()
    this.cattle.shotPerDam$('2018-01-01').subscribe(
      value => {
        this.test=value
      }

    )
  }

  ngOnChanges() {
    this.dashboardItems= this.dashboard.updatedDahsboard()
  }

}
