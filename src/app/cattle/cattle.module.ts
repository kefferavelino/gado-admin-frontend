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
import { AnimalGeneticsComponent } from './animal-detail/animal-genetics/animal-genetics.component';
import { AnimalDamHabilityComponent } from './animal-detail/animal-dam-hability/animal-dam-hability.component';
import { SireMainComponent } from './sire-detail/sire-main/sire-main.component'

import { PerfectScrollbarModule } from 'ngx-perfect-scrollbar';
import { AnimalBirthComponent } from './animal-detail/animal-birth/animal-birth.component';
import { SireTimelineComponent } from './sire-detail/sire-timeline/sire-timeline.component';

@NgModule({
  imports: [
    CommonModule,
    CattleRoutingModule,
    SharedModule,
    SharedLayoutModule,
    PerfectScrollbarModule,
  ],
  declarations: [
    CattleComponent,
    AnimalDetailComponent,
    SireDetailComponent,
    AnimalMainComponent,
    AnimalTimelineComponent,
    AnimalGeneticsComponent,
    AnimalDamHabilityComponent,
    SireMainComponent,
    AnimalBasicsComponent,
    AnimalBirthComponent,
    SireTimelineComponent
  ],
  exports: [
    AnimalMainComponent,
    AnimalBasicsComponent
  ]
})
export class CattleModule { }
