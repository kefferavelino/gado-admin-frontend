import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardComponent } from './dashboard/dashboard.component';

import { SharedModule } from '../shared/shared.module';
import { MarketInfoComponent } from './market-info/market-info.component';
import { CattleInfoComponent } from './cattle-info/cattle-info.component'

@NgModule({
  imports: [
    CommonModule,
    SharedModule
  ],
  declarations: [DashboardComponent, MarketInfoComponent, CattleInfoComponent]
})
export class DashboardModule { }
