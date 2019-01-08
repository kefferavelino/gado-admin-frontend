import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { NgModule } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms'
import { HttpClientModule } from "@angular/common/http";

import { AngularFireModule } from '@angular/fire';
import { AngularFirestoreModule } from '@angular/fire/firestore';
import { AngularFireDatabaseModule } from '@angular/fire/database';

import { RoutingModule } from 'src/app/routing/routing.module';
import { CoreModule } from 'src/app/core/core.module';
import { LayoutModule } from 'src/app/layout/layout.module';
import { UnguardedModule } from 'src/app/unguarded/unguarded.module';
import { SharedModule } from 'src/app/shared/shared.module';
import { CattleModule } from 'src/app/cattle/cattle.module';
import { DashboardModule } from 'src/app/dashboard/dashboard.module';

import { AppComponent } from './app.component';

import { environment } from '../environments/environment';

import { AuthService } from './core/auth.service'
import { AuthGuardService } from './core/auth-guard.service';

import {LOCALE_ID} from '@angular/core';
import { registerLocaleData } from '@angular/common';
import localePt from '@angular/common/locales/pt';

registerLocaleData(localePt, 'pt');

@NgModule({
  declarations: [
    AppComponent,
  ],
  imports: [
    BrowserAnimationsModule,
    ReactiveFormsModule,
    HttpClientModule,
    CoreModule,
    UnguardedModule,
    LayoutModule,
    RoutingModule,
    SharedModule,
    CattleModule,
    DashboardModule,
    AngularFireModule.initializeApp(environment.firebase),
    AngularFirestoreModule,
    AngularFireDatabaseModule
  ],
  providers: [
    AuthService,
    AuthGuardService,
    { provide: LOCALE_ID, useValue: 'pt' }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
