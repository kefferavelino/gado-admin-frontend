import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { EventRoutingModule } from 'src/app/event/event-routing.module';

import { SharedModule } from '../shared/shared.module';

import { EventComponent } from './event/event.component';
import { MountDetailComponent } from './mount-detail/mount-detail.component';
import { CalvingDetailComponent } from './calving-detail/calving-detail.component';
import { WeaningDetailComponent } from './weaning-detail/weaning-detail.component';
import { DeathDetailComponent } from './death-detail/death-detail.component';

@NgModule({
  declarations: [
    EventComponent,
    MountDetailComponent,
    CalvingDetailComponent,
    WeaningDetailComponent,
    DeathDetailComponent
  ],
  imports: [
    CommonModule,
    EventRoutingModule,
    SharedModule,
  ]
})
export class EventModule { }
