import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { LayoutComponent } from 'src/app/layout/layout/layout.component'
import { LandingPageComponent } from 'src/app/unguarded/landing-page/landing-page.component'

import { LoginComponent } from 'src/app/unguarded/login/login.component'
import { SignupComponent } from 'src/app/unguarded/signup/signup.component'

import { canActivate, redirectUnauthorizedTo, redirectLoggedInTo } from '@angular/fire/auth-guard';

//Auth Guards
const redirectUnauthorizedToLogin = () => redirectUnauthorizedTo(['login']);
const redirectLoggedInToDefault = () => redirectLoggedInTo(['']);

//Routes
const routes: Routes = [
  {
    path: '',
    component: LayoutComponent,
    // Use function-style guard to ensure evaluation happens within an injection context
    canActivate: [() => canActivate(redirectUnauthorizedToLogin)],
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
    // Use function-style guard to ensure evaluation happens within an injection context
    canActivate: [() => canActivate(redirectLoggedInToDefault)],
    children: [
      {path:'', redirectTo: 'login', pathMatch: 'full'},
      {path:'login', component: LoginComponent},
      {path:'signup', component: SignupComponent}
    ]
  }
];


@NgModule({
  imports: [
    RouterModule.forRoot(routes, {})
  ],
  exports: [
  RouterModule,
],
  declarations: []
})
export class RoutingModule { }
