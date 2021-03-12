import { NgModule } from '@angular/core';

import { Routes, RouterModule } from '@angular/router';

import { DeathDetailComponent } from 'src/app/events/death-detail/death-detail.component';
import { WeaningDetailComponent } from 'src/app/events/weaning-detail/weaning-detail.component';
import { CalvingDetailComponent } from 'src/app/events/calving-detail/calving-detail.component';
import { MountDetailComponent } from 'src/app/events/mount-detail/mount-detail.component';
import { EventsComponent } from 'src/app/events/events/events.component';
import { EventAddMultipleComponent } from 'src/app/events/event-add-multiple/event-add-multiple.component';


const routes: Routes = [
  {path: '', redirectTo: 'mounts', pathMatch: 'full'},
  {path:'mounts', component: EventsComponent},
  {path:'calvings', component: EventsComponent},
  {path:'vaccinations', component: EventsComponent},
  {path:'weanings', component: EventsComponent},
  {path:'deaths', component: EventsComponent},
  {path:'calving-detail/:id', component: CalvingDetailComponent},
  {path:'mount-detail/:id', component: MountDetailComponent},
  {path:'weaning-detail/:id', component: WeaningDetailComponent},
  {path:'death-detail/:id', component: DeathDetailComponent},
  {path:'add-multiple/:eventType', component: EventAddMultipleComponent},
];
@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class EventRoutingModule { }
