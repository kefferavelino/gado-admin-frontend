import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CattleComponent } from './cattle/cattle.component';

import { SharedModule } from '../shared/shared.module'


@NgModule({
  imports: [
    CommonModule,
    SharedModule
  ],
  declarations: [CattleComponent]
})
export class CattleModule { }
