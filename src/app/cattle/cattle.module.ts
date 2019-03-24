import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CattleComponent } from './cattle/cattle.component';

import { SharedModule } from '../shared/shared.module';

import { DataTablesModule } from 'angular-datatables';

import { CattleListComponent } from './cattle-list/cattle-list.component'


@NgModule({
  imports: [
    CommonModule,
    DataTablesModule,
    SharedModule
  ],
  declarations: [CattleComponent, CattleListComponent]
})
export class CattleModule { }
