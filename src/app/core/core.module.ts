import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SharedModule } from 'src/app/shared/shared.module'
import { AuthService } from './auth.service';

import { DialogBoxComponent } from 'src/app/shared/dialog-box/dialog-box.component'


@NgModule({
  imports: [
    CommonModule,
    SharedModule
  ],
  exports: [
  ],
  declarations: [
  ],
  entryComponents:[
    DialogBoxComponent,
  ],
  providers: [
    AuthService
  ]
})
export class CoreModule { }
