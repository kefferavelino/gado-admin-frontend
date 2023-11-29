import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CattleRoutingModule } from 'src/app/cattle/cattle-routing.module';

import { SharedModule } from '../shared/shared.module';
import { SharedLayoutModule } from '../shared-layout/shared-layout.module';

import { CattleComponent } from './cattle/cattle.component';
import { AnimalDetailComponent } from './animal-detail/animal-detail.component';
import { SireDetailComponent } from './sire-detail/sire-detail.component';
import { AnimalMainComponent } from './animal-detail/animal-main/animal-main.component';
import { AnimalBasicsComponent } from './animal-detail/animal-basics/animal-basics.component';

import { AnimalTimelineComponent } from './animal-detail/animal-timeline/animal-timeline.component';
import { AnimalDamPerformanceComponent } from './animal-detail/animal-dam-performance/animal-dam-performance.component';
import { SireMainComponent } from './sire-detail/sire-main/sire-main.component'

// import { PerfectScrollbarModule } from 'ngx-perfect-scrollbar';
import { AnimalBirthComponent } from './animal-detail/animal-birth/animal-birth.component';
import { AnimalPedigreeComponent } from './animal-detail/animal-pedigree/animal-pedigree.component';
import { MultiEditComponent } from './cattle/multi-edit/multi-edit.component';
import { AddOptionsComponent } from './cattle/add-options/add-options.component';
import { AddMultipleComponent } from './add-multiple/add-multiple.component';

@NgModule({
  imports: [
    CommonModule,
    CattleRoutingModule,
    SharedModule,
    SharedLayoutModule,
    // PerfectScrollbarModule,
  ],
  declarations: [
    CattleComponent,
    AnimalDetailComponent,
    SireDetailComponent,
    AnimalMainComponent,
    AnimalTimelineComponent,
    AnimalDamPerformanceComponent,
    SireMainComponent,
    AnimalBasicsComponent,
    AnimalBirthComponent,
    AnimalPedigreeComponent,
    MultiEditComponent,
    AddOptionsComponent,
    AddMultipleComponent
  ],
  exports: [
    AnimalMainComponent,
    AnimalBasicsComponent
  ]
})
export class CattleModule {}
