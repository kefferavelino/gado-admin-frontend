import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { NgModule } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms'


import { AngularFireModule } from '@angular/fire';
import { AngularFirestoreModule } from '@angular/fire/firestore';

import { RoutingModule } from 'src/app/routing/routing.module';
import { CoreModule } from 'src/app/core/core.module';
import { AuthModule } from 'src/app/auth/auth.module';

import { AppComponent } from './app.component';

import { environment } from '../environments/environment';

import { AuthService } from './auth/auth.service'
import { AuthGuardService } from './auth/auth-guard.service';

@NgModule({
  declarations: [
    AppComponent
  ],
  imports: [
    BrowserAnimationsModule,
    ReactiveFormsModule,
    CoreModule,
    RoutingModule,
    AuthModule,
    AngularFireModule.initializeApp(environment.firebase),
    AngularFirestoreModule
  ],
  providers: [
    AuthService,
    AuthGuardService
    ],
  bootstrap: [AppComponent]
})
export class AppModule { }
