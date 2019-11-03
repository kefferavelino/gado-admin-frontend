import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { ProfileComponent } from './profile/profile.component';
import { ConfigComponent } from './config/config.component';


const routes: Routes = [
  {path: '', redirectTo: 'sellings', pathMatch: 'full'},
  {path:'profile', component: ProfileComponent},
  {path:'config', component: ConfigComponent},
];
@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})

export class UserRoutingModule { }
