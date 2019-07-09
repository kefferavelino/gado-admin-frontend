import { NgModule } from '@angular/core';

import { Routes, RouterModule } from '@angular/router';

import { DeathDetailComponent } from 'src/app/event/death-detail/death-detail.component';
import { WeaningDetailComponent } from 'src/app/event/weaning-detail/weaning-detail.component';
import { CalvingDetailComponent } from 'src/app/event/calving-detail/calving-detail.component';
import { MountDetailComponent } from 'src/app/event/mount-detail/mount-detail.component';
import { EventComponent } from 'src/app/event/event/event.component';

const routes: Routes = [
  {path: '', redirectTo: 'mounts', pathMatch: 'full'},
  {path:'mounts', component: EventComponent},
  {path:'calvings', component: EventComponent},
  {path:'vaccinations', component: EventComponent},
  {path:'weanings', component: EventComponent},
  {path:'deaths', component: EventComponent},
  {path:'calving-detail/:id', component: CalvingDetailComponent},
  {path:'mount-detail/:id', component: MountDetailComponent},
  {path:'weaning-detail/:id', component: WeaningDetailComponent},
  {path:'death-detail/:id', component: DeathDetailComponent},
];
@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class EventRoutingModule { }
