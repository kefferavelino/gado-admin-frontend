import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RoutingModule } from 'src/app/routing/routing.module';
import { ReactiveFormsModule } from '@angular/forms'

import { LoginComponent } from './login/login.component';
import { SignupComponent } from './signup/signup.component';
import { LandingPageComponent } from './landing-page/landing-page.component';


@NgModule({
  imports: [
    CommonModule,
    RoutingModule,
    ReactiveFormsModule,
    //AngularFireAuthModule
  ],
  declarations: [
    LoginComponent,
    SignupComponent,
    LandingPageComponent
  ]
})
export class UnguardedModule { }
