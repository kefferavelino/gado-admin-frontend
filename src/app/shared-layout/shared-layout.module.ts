import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms'

import { FrameListsComponent } from './frame-lists/frame-lists.component';

import { SharedModule } from '../shared/shared.module';

@NgModule({
  declarations: [
    FrameListsComponent,
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    SharedModule,
  ],
  exports: [
    FrameListsComponent,
  ]
})
export class SharedLayoutModule { }
