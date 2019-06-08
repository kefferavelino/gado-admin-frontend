import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { HandlingRoutingModule } from 'src/app/handling/handling-routing.module';

import { SharedModule } from '../shared/shared.module';

import { HandlingComponent } from './handling/handling.component';

@NgModule({
  declarations: [
    HandlingComponent
  ],
  imports: [
    CommonModule,
    HandlingRoutingModule,
    SharedModule,
  ]
})
export class HandlingModule { }
