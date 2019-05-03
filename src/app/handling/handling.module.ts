import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RoutingModule } from 'src/app/routing/routing.module';

import { SharedModule } from '../shared/shared.module';

import { HandlingListComponent } from './handling-list/handling-list.component';
import { HandlingComponent } from './handling/handling.component';

@NgModule({
  declarations: [HandlingListComponent, HandlingComponent],
  imports: [
    CommonModule,
    SharedModule,
    RoutingModule
  ]
})
export class HandlingModule { }
