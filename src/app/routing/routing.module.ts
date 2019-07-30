import { NgModule } from '@angular/core';

import { Routes, RouterModule } from '@angular/router';

import { LayoutComponent } from 'src/app/layout/layout/layout.component'
import { LandingPageComponent } from 'src/app/unguarded/landing-page/landing-page.component'

import { LoginComponent } from 'src/app/unguarded/login/login.component'

import { AuthGuardService } from 'src/app/core/auth-guard.service';

const routes: Routes = [
  {
    path: '',
    component: LayoutComponent,
    canActivate: [AuthGuardService],
    children: [
      {path:'', redirectTo: 'dashboard', pathMatch: 'full'},
      {path:'dashboard', loadChildren: '../dashboard/dashboard.module#DashboardModule'},
      {path:'cattle', loadChildren: '../cattle/cattle.module#CattleModule'},
      {path:'event', loadChildren: '../event/event.module#EventModule'},
      {path:'transactions', loadChildren: '../transactions/transactions.module#TransactionsModule'},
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
