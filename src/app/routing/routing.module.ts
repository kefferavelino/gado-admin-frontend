import { NgModule } from '@angular/core';

import { Routes, RouterModule } from '@angular/router';

import { LayoutComponent } from 'src/app/layout/layout/layout.component'
import { LandingPageComponent } from 'src/app/unguarded/landing-page/landing-page.component'
import { CattleComponent } from 'src/app/cattle/cattle/cattle.component';
import { AnimalDetailComponent } from 'src/app/cattle/animal-detail/animal-detail.component';
import { SireDetailComponent } from 'src/app/cattle/sire-detail/sire-detail.component';
import { DashboardComponent } from 'src/app/dashboard/dashboard/dashboard.component';
import { HandlingComponent } from 'src/app/handling/handling/handling.component';


import { LoginComponent } from 'src/app/unguarded/login/login.component'

import { AuthGuardService } from 'src/app/core/auth-guard.service';

const routes: Routes = [
  {
    path: '',
    component: LayoutComponent,
    canActivate: [AuthGuardService],
    children: [
      {path:'', redirectTo: 'dashboard', pathMatch: 'full'},
      {path:'dashboard', component: DashboardComponent},
      {path:'cattle-active', component: CattleComponent},
      {path:'cattle-inactive', component: CattleComponent},
      {path:'sires', component: CattleComponent},
      {path:'animal-detail/:id', component: AnimalDetailComponent},
      {path:'sire-detail/:id', component: SireDetailComponent},
      {path:'mounts', component: HandlingComponent},
      {path:'calvings', component: HandlingComponent},
      {path:'vaccinations', component: HandlingComponent},
      {path:'weanings', component: HandlingComponent},
    ]
  },
  {
    path: '',
    component: LandingPageComponent,
    children: [
      {path:'', redirectTo: 'login', pathMatch: 'full'},
      {path:'login', component: LoginComponent}
    ]
  }
];


@NgModule({
  imports: [
    RouterModule.forRoot(routes)
  ],
  exports: [
  RouterModule,
],
  declarations: []
})
export class RoutingModule { }
