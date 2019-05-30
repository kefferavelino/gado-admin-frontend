import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { SharedModule } from '../shared/shared.module';

import { DashboardRoutingModule } from 'src/app/dashboard/dashboard-routing.module';

import { DashboardComponent } from './dashboard/dashboard.component';
import { MarketInfoComponent } from './market-info/market-info.component';
import { CattleInfoComponent } from './cattle-info/cattle-info.component'

@NgModule({
  imports: [
    CommonModule,
    DashboardRoutingModule,
    SharedModule
  ],
  declarations: [
    DashboardComponent,
    MarketInfoComponent,
    CattleInfoComponent
  ]
})
export class DashboardModule { }
