import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms'

import { AngularFireAuthModule } from '@angular/fire/auth';

import { LoginComponent } from './login/login.component';

import { AuthService } from 'src/app/auth/auth.service';

@NgModule({
  imports: [
    CommonModule,
    ReactiveFormsModule,
    AngularFireAuthModule
  ],
  declarations: [LoginComponent],
  providers: [
    AuthService
  ],
  exports: [
    ReactiveFormsModule
  ]
})
export class AuthModule { }
