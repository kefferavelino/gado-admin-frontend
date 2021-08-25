import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { pipe } from 'rxjs';
import { map, tap } from 'rxjs/operators';

import { LayoutComponent } from 'src/app/layout/layout/layout.component'
import { LandingPageComponent } from 'src/app/unguarded/landing-page/landing-page.component'

import { LoginComponent } from 'src/app/unguarded/login/login.component'

import { canActivate, customClaims, redirectUnauthorizedTo, redirectLoggedInTo } from '@angular/fire/compat/auth-guard';

//Auth Guards
const redirectNonAdminToLogin = () => pipe(customClaims, map(claims => claims.hasOwnProperty('admin') || ['login']));
const redirectUnauthorizedToLogin = () => redirectUnauthorizedTo(['login']);
const redirectLoggedInToDefault = () => redirectLoggedInTo(['']);
//Routes
const routes: Routes = [
  {
    path: '',
    component: LayoutComponent,
    ...canActivate(redirectUnauthorizedToLogin),
    children: [
      {path:'', redirectTo: 'dashboard', pathMatch: 'full'},
      {path:'dashboard', loadChildren: () => import('../dashboard/dashboard.module').then(m => m.DashboardModule)},
      {path:'cattle', loadChildren: () => import('../cattle/cattle.module').then(m => m.CattleModule)},
      {path:'events', loadChildren: () => import('../events/event.module').then(m => m.EventModule)},
      {path:'transactions', loadChildren: () => import('../transactions/transactions.module').then(m => m.TransactionsModule)},
      {path:'user', loadChildren: () => import('../user/user.module').then(m => m.UserModule)},
    ]
  },
  {
    path: '',
    component: LandingPageComponent,
    ...canActivate(redirectLoggedInToDefault),
    children: [
      {path:'', redirectTo: 'login', pathMatch: 'full'},
      {path:'login', component: LoginComponent}
    ]
  }
];


@NgModule({
  imports: [
    RouterModule.forRoot(routes, { relativeLinkResolution: 'legacy' })
  ],
  exports: [
  RouterModule,
],
  declarations: []
})
export class RoutingModule { }
