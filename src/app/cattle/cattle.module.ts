import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RoutingModule } from 'src/app/routing/routing.module';

import { CattleComponent } from './cattle/cattle.component';

import { SharedModule } from '../shared/shared.module';

import { DataTablesModule } from 'angular-datatables';

import { CattleListComponent } from './cattle-list/cattle-list.component';
import { AnimalDetailComponent } from './animal-detail/animal-detail.component';
import { SireDetailComponent } from './sire-detail/sire-detail.component';
import { AnimalMainComponent } from './animal-detail/animal-main/animal-main.component';
import { AnimalTimelineComponent } from './animal-detail/animal-timeline/animal-timeline.component';
import { AnimalGeneticsComponent } from './animal-detail/animal-genetics/animal-genetics.component';
import { AnimalDamHabilityComponent } from './animal-detail/animal-dam-hability/animal-dam-hability.component';
import { SireMainComponent } from './sire-detail/sire-main/sire-main.component'

import { PerfectScrollbarModule } from 'ngx-perfect-scrollbar';


@NgModule({
  imports: [
    CommonModule,
    DataTablesModule,
    SharedModule,
    RoutingModule,
    PerfectScrollbarModule
  ],
  declarations: [
    CattleComponent,
    CattleListComponent,
    AnimalDetailComponent,
    SireDetailComponent,
    AnimalMainComponent,
    AnimalTimelineComponent,
    AnimalGeneticsComponent,
    AnimalDamHabilityComponent,
    SireMainComponent
  ]
})
export class CattleModule { }
