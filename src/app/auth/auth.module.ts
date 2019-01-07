import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms'

import { LoginLayoutComponent } from './login-layout/login-layout.component';
import { AngularFireAuthModule } from '@angular/fire/auth';

import { RoutingModule } from 'src/app/routing/routing.module';

import { LoginComponent } from './login/login.component';

import { AuthService } from 'src/app/auth/auth.service';

@NgModule({
  imports: [
    CommonModule,
    ReactiveFormsModule,
    AngularFireAuthModule,
    RoutingModule
  ],
  declarations: [
    LoginComponent,
    LoginLayoutComponent,
  ],
  providers: [
    AuthService
  ],
  exports: [
    ReactiveFormsModule
  ]
})
export class AuthModule { }
