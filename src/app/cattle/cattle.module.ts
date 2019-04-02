import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CattleComponent } from './cattle/cattle.component';

import { SharedModule } from '../shared/shared.module';

import { DataTablesModule } from 'angular-datatables';

import { CattleListComponent } from './cattle-list/cattle-list.component';
import { AnimalDetailComponent } from './animal-detail/animal-detail.component';
import { SireDetailComponent } from './sire-detail/sire-detail.component'


@NgModule({
  imports: [
    CommonModule,
    DataTablesModule,
    SharedModule
  ],
  declarations: [CattleComponent, CattleListComponent, AnimalDetailComponent, SireDetailComponent]
})
export class CattleModule { }
