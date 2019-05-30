import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { CattleComponent } from 'src/app/cattle/cattle/cattle.component';
import { AnimalDetailComponent } from 'src/app/cattle/animal-detail/animal-detail.component';
import { SireDetailComponent } from 'src/app/cattle/sire-detail/sire-detail.component';


const routes: Routes = [
  {path: '', redirectTo: 'cattle-active', pathMatch: 'full'},
  {path:'cattle-active', component: CattleComponent},
  {path:'cattle-inactive', component: CattleComponent},
  {path:'sires', component: CattleComponent},
  {path:'animal-detail/:id', component: AnimalDetailComponent},
  {path:'sire-detail/:id', component: SireDetailComponent},
];
@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CattleRoutingModule { }
