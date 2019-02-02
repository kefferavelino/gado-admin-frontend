import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ContentHeaderComponent } from './content-header/content-header.component';
import { MarketCardComponent } from './market-card/market-card.component';
import { WeatherCardComponent } from './weather-card/weather-card.component';
import { IndexCardComponent } from './index-card/index-card.component';
import { BoxCollapsibleComponent } from './box-collapsible/box-collapsible.component';



@NgModule({
  imports: [
    CommonModule
  ],
  declarations: [
    ContentHeaderComponent,
    MarketCardComponent,
    WeatherCardComponent,
    IndexCardComponent,
    BoxCollapsibleComponent
  ],
  exports: [
    ContentHeaderComponent,
    MarketCardComponent,
    WeatherCardComponent,
    IndexCardComponent,
    BoxCollapsibleComponent
  ],
  providers: [
  ]
})
export class SharedModule { }
