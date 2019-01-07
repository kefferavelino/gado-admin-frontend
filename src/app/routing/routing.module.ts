import { NgModule } from '@angular/core';

import { Routes, RouterModule } from '@angular/router';

import { HomeLayoutComponent } from 'src/app/core/home-layout/home-layout.component'
import { LoginLayoutComponent } from 'src/app/auth/login-layout/login-layout.component'
import { CattleComponent } from 'src/app/cattle/cattle.component';
import { DashboardComponent } from 'src/app/dashboard/dashboard.component';

import { LoginComponent } from 'src/app/auth/login/login.component'


import { AuthGuardService } from 'src/app/auth/auth-guard.service';

const routes: Routes = [
  {
    path: '',
    component: HomeLayoutComponent,
    canActivate: [AuthGuardService],
    children: [
      {path:'', redirectTo: 'dashboard', pathMatch: 'full'},
      {path:'dashboard', component: DashboardComponent},
      {path:'cattle-active', component: CattleComponent},
      {path:'cattle-inactive', component: CattleComponent},
      {path:'sires', component: CattleComponent},
      // {path:'animal-detail/:id', component: AnimalDetailComponent},
      // {path:'sire-detail/:id', component: SireDetailComponent}
    ]
  },
  {
    path: '',
    component: LoginLayoutComponent,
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
