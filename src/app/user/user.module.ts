import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { UserRoutingModule } from 'src/app/user/user-routing.module';

import { SharedModule } from '../shared/shared.module';
import { SharedLayoutModule } from '../shared-layout/shared-layout.module';

import { ProfileComponent } from './profile/profile.component';
import { ConfigComponent } from './config/config.component';



@NgModule({
  declarations: [ProfileComponent, ConfigComponent],
  imports: [
    CommonModule,
    SharedModule,
    SharedLayoutModule,
    UserRoutingModule,
  ]
})
export class UserModule { }
