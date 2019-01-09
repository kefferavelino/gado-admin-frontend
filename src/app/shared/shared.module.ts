import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ContentHeaderComponent } from './content-header/content-header.component';
import { MarketCardComponent } from './market-card/market-card.component';
import { WeatherCardComponent } from './weather-card/weather-card.component';



@NgModule({
  imports: [
    CommonModule
  ],
  declarations: [
    ContentHeaderComponent,
    MarketCardComponent,
    WeatherCardComponent
  ],
  exports: [
    ContentHeaderComponent,
    MarketCardComponent,
    WeatherCardComponent
  ],
  providers: [
  ]
})
export class SharedModule { }
