import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms'

import { SharedModule } from '../shared/shared.module';

import { FrameListsComponent } from './frame-lists/frame-lists.component';
import { FrameDetailComponent } from './frame-detail/frame-detail.component';
import { InlineAnimalComponent } from './inline-animal/inline-animal.component';

@NgModule({
  declarations: [
    FrameListsComponent,
    FrameDetailComponent,
    InlineAnimalComponent,
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    SharedModule,
  ],
  exports: [
    FrameListsComponent,
    FrameDetailComponent,
    InlineAnimalComponent,
  ]
})
export class SharedLayoutModule { }
