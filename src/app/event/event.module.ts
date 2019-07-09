import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { EventRoutingModule } from 'src/app/event/event-routing.module';

import { SharedModule } from '../shared/shared.module';

import { EventComponent } from './event/event.component';

@NgModule({
  declarations: [
    EventComponent
  ],
  imports: [
    CommonModule,
    EventRoutingModule,
    SharedModule,
  ]
})
export class EventModule { }
