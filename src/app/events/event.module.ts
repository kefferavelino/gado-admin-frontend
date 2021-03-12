import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { EventRoutingModule } from 'src/app/events/event-routing.module';

import { CattleModule } from 'src/app/cattle/cattle.module';

import { SharedModule } from '../shared/shared.module';
import { SharedLayoutModule } from '../shared-layout/shared-layout.module';

import { EventsComponent } from './events/events.component';
import { MountDetailComponent } from './mount-detail/mount-detail.component';
import { CalvingDetailComponent } from './calving-detail/calving-detail.component';
import { WeaningDetailComponent } from './weaning-detail/weaning-detail.component';
import { DeathDetailComponent } from './death-detail/death-detail.component';
import { MountDetailInlineComponent } from './calving-detail/mount-detail-inline/mount-detail-inline.component';
import { EventAddMultipleComponent } from './event-add-multiple/event-add-multiple.component';

@NgModule({
  declarations: [
    EventsComponent,
    MountDetailComponent,
    CalvingDetailComponent,
    WeaningDetailComponent,
    DeathDetailComponent,
    MountDetailInlineComponent,
    EventAddMultipleComponent,
  ],
  imports: [
    CommonModule,
    EventRoutingModule,
    SharedModule,
    SharedLayoutModule,
    CattleModule,
  ]
})
export class EventModule { }
