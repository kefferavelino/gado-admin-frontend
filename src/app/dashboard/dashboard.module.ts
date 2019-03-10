import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { ChartsModule } from 'ng2-charts';

import { SharedModule } from '../shared/shared.module';

import { DashboardComponent } from './dashboard/dashboard.component';
import { MarketInfoComponent } from './market-info/market-info.component';
import { CattleInfoComponent } from './cattle-info/cattle-info.component'

@NgModule({
  imports: [
    CommonModule,
    SharedModule,
    ChartsModule
  ],
  declarations: [DashboardComponent, MarketInfoComponent, CattleInfoComponent]
})
export class DashboardModule { }
