import { BrowserAnimationsModule  } from '@angular/platform-browser/animations';
import { HammerModule  } from '@angular/platform-browser';
import { NgModule } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms'
import { HttpClientModule } from "@angular/common/http";


import { provideFirebaseApp, initializeApp } from '@angular/fire/app'
import { provideFirestore, getFirestore, enableIndexedDbPersistence } from '@angular/fire/firestore'
import { provideStorage, getStorage } from '@angular/fire/storage'
import { provideAuth, getAuth } from '@angular/fire/auth'

/*
*************APAGAR************
*/
import { AngularFireModule } from '@angular/fire/compat';
//import { AngularFirestoreModule } from '@angular/fire/compat/firestore';
//import { AngularFireDatabaseModule } from '@angular/fire/compat/database';
//import { AngularFireStorageModule } from '@angular/fire/compat/storage';
/*
*************APAGAR************
*/
import { ToastrModule } from 'ngx-toastr';

import { RoutingModule } from 'src/app/routing/routing.module';
import { CoreModule } from 'src/app/core/core.module';
import { LayoutModule } from 'src/app/layout/layout.module';
import { UnguardedModule } from 'src/app/unguarded/unguarded.module';
import { SharedModule } from 'src/app/shared/shared.module';
import { CattleModule } from 'src/app/cattle/cattle.module';
import { DashboardModule } from 'src/app/dashboard/dashboard.module';
import { EventModule } from 'src/app/events/event.module';
import { TransactionsModule } from 'src/app/transactions/transactions.module';

import { AppComponent } from './app.component';

import { environment } from '../environments/environment';

import { AuthService } from './core/auth.service'
import { AuthGuardService } from './core/auth-guard.service';

import {LOCALE_ID} from '@angular/core';
import { registerLocaleData } from '@angular/common';
import localePt from '@angular/common/locales/pt';
import { httpInterceptorProviders } from './core/interceptors/index'


import { PerfectScrollbarModule } from 'ngx-perfect-scrollbar';
import { PERFECT_SCROLLBAR_CONFIG } from 'ngx-perfect-scrollbar';
import { PerfectScrollbarConfigInterface } from 'ngx-perfect-scrollbar';
import { ServiceWorkerModule } from '@angular/service-worker';

const DEFAULT_PERFECT_SCROLLBAR_CONFIG: PerfectScrollbarConfigInterface = {
    //suppressScrollX: true
};

registerLocaleData(localePt, 'pt');

@NgModule({
  declarations: [
    AppComponent,
  ],
  imports: [
    BrowserAnimationsModule,
    HammerModule,
    ReactiveFormsModule,
    HttpClientModule,
    CoreModule,
    PerfectScrollbarModule,
    UnguardedModule,
    LayoutModule,
    RoutingModule,
    SharedModule,
    CattleModule,
    DashboardModule,
    EventModule,
    TransactionsModule,
    provideFirebaseApp(() => initializeApp(environment.firebase)),
    provideFirestore(() => {
        const firestore = getFirestore();
        enableIndexedDbPersistence(firestore);
        return firestore;
    }),
    provideStorage(() => getStorage()),
    provideAuth(() => getAuth()),
    AngularFireModule.initializeApp(environment.firebase),
    //AngularFirestoreModule,
    //AngularFireStorageModule,
    ToastrModule.forRoot(), // ToastrModule added
    ServiceWorkerModule.register('ngsw-worker.js', { enabled: environment.production })
  ],
  providers: [
    AuthService,
    AuthGuardService,
    { provide: LOCALE_ID, useValue: 'pt' },
    {
      provide: PERFECT_SCROLLBAR_CONFIG,
      useValue: DEFAULT_PERFECT_SCROLLBAR_CONFIG
    },
    httpInterceptorProviders
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
