import { NgModule } from '@angular/core';
import { EventModule } from 'src/app/events/event.module';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms'

import { SharedModule } from '../shared/shared.module';

import { FrameListsComponent } from './frame-lists/frame-lists.component';
import { FrameDetailComponent } from './frame-detail/frame-detail.component';
import { InlineAnimalComponent } from './inline-animal/inline-animal.component';
import { InlineEventComponent } from './inline-event/inline-event.component';
import { InlineMountComponent } from './inline-mount/inline-mount.component';
import { InlineCalvingComponent } from './inline-calving/inline-calving.component';
import { InlineWeaningComponent } from './inline-weaning/inline-weaning.component';
import { InlineDeathComponent } from './inline-death/inline-death.component';

@NgModule({
  declarations: [
    FrameListsComponent,
    FrameDetailComponent,
    InlineAnimalComponent,
    InlineEventComponent,
    InlineMountComponent,
    InlineCalvingComponent,
    InlineWeaningComponent,
    InlineDeathComponent,
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    SharedModule,
    //EventModule,
  ],
  exports: [
    FrameListsComponent,
    FrameDetailComponent,
    InlineAnimalComponent,
    InlineEventComponent,
  ]
})
export class SharedLayoutModule { }
