import { Component, OnInit } from '@angular/core';

import { dashboardItems } from '../../core/config/dashboard-items'

import { CattleInfoData } from '../../core/models/cattle-info.model'

@Component({
  selector: 'gadm-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {

  public dashboardItems:CattleInfoData[] = <CattleInfoData[]>dashboardItems;

  constructor() { }

  ngOnInit() {
    console.log(dashboardItems)
  }

}
