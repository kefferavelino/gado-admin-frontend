import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { EventComponent } from 'src/app/event/event/event.component';

const routes: Routes = [
  {path: '', redirectTo: 'mounts', pathMatch: 'full'},
  {path:'mounts', component: EventComponent},
  {path:'calvings', component: EventComponent},
  {path:'vaccinations', component: EventComponent},
  {path:'weanings', component: EventComponent},
  {path:'deaths', component: EventComponent}
];
@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class EventRoutingModule { }
