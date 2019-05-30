import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { HandlingComponent } from 'src/app/handling/handling/handling.component';

const routes: Routes = [
  {path: '', redirectTo: 'mounts', pathMatch: 'full'},
  {path:'mounts', component: HandlingComponent},
  {path:'calvings', component: HandlingComponent},
  {path:'vaccinations', component: HandlingComponent},
  {path:'weanings', component: HandlingComponent},
];
@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class HandlingRoutingModule { }
