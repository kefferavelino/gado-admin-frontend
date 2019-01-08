import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ContentHeaderComponent } from './content-header/content-header.component';
import { MarketCardComponent } from './market-card/market-card.component';



@NgModule({
  imports: [
    CommonModule
  ],
  declarations: [
    ContentHeaderComponent,
    MarketCardComponent
  ],
  exports: [
    ContentHeaderComponent,
    MarketCardComponent
  ],
  providers: [
  ]
})
export class SharedModule { }
