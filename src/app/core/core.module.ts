import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { RoutingModule } from 'src/app/routing/routing.module';

import { LoginLayoutComponent } from './layouts/login-layout/login-layout.component';
import { HomeLayoutComponent } from './layouts/home-layout/home-layout.component';

@NgModule({
  imports: [
    CommonModule,
    RoutingModule
  ],
  exports: [
    RoutingModule
  ],
  declarations: [LoginLayoutComponent, HomeLayoutComponent]
})
export class CoreModule { }
