import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ChartsModule } from 'ng2-charts';

import { ContentHeaderComponent } from './content-header/content-header.component';
import { MarketCardComponent } from './market-card/market-card.component';
import { WeatherCardComponent } from './weather-card/weather-card.component';
import { IndexCardComponent } from './index-card/index-card.component';
import { BoxCollapsibleComponent } from './box-collapsible/box-collapsible.component';
import { ChartCardComponent } from './chart-card/chart-card.component';




@NgModule({
  imports: [
    CommonModule,
    ChartsModule
  ],
  declarations: [
    ContentHeaderComponent,
    MarketCardComponent,
    WeatherCardComponent,
    IndexCardComponent,
    BoxCollapsibleComponent,
    ChartCardComponent
  ],
  exports: [
    ChartsModule,
    ContentHeaderComponent,
    MarketCardComponent,
    WeatherCardComponent,
    IndexCardComponent,
    BoxCollapsibleComponent,
    ChartCardComponent
  ],
  providers: [
  ]
})
export class SharedModule { }
