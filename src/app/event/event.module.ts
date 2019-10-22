import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { EventRoutingModule } from 'src/app/event/event-routing.module';

import { CattleModule } from 'src/app/cattle/cattle.module';

import { SharedModule } from '../shared/shared.module';
import { SharedLayoutModule } from '../shared-layout/shared-layout.module';

import { EventComponent } from './event/event.component';
import { MountDetailComponent } from './mount-detail/mount-detail.component';
import { CalvingDetailComponent } from './calving-detail/calving-detail.component';
import { WeaningDetailComponent } from './weaning-detail/weaning-detail.component';
import { DeathDetailComponent } from './death-detail/death-detail.component';
import { MountDetailInlineComponent } from './calving-detail/mount-detail-inline/mount-detail-inline.component';

@NgModule({
  declarations: [
    EventComponent,
    MountDetailComponent,
    CalvingDetailComponent,
    WeaningDetailComponent,
    DeathDetailComponent,
    MountDetailInlineComponent,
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
