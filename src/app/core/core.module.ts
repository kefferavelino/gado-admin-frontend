import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { PerfectScrollbarModule } from 'ngx-perfect-scrollbar';
import { PERFECT_SCROLLBAR_CONFIG } from 'ngx-perfect-scrollbar';
import { PerfectScrollbarConfigInterface } from 'ngx-perfect-scrollbar';

import { RoutingModule } from 'src/app/routing/routing.module';

import { LoginLayoutComponent } from './login-layout/login-layout.component';
import { HomeLayoutComponent } from './home-layout/home-layout.component';
import { HeaderComponent } from './header/header.component';
import { SidebarComponent } from './sidebar/sidebar.component';
import { FooterComponent } from './footer/footer.component';
import { UserNavComponent } from './user-nav/user-nav.component';
import { UserMenuComponent } from './user-menu/user-menu.component';
import { NotificationComponent } from './notification/notification.component';
import { SidemenuItemComponent } from './sidemenu-item/sidemenu-item.component';

const DEFAULT_PERFECT_SCROLLBAR_CONFIG: PerfectScrollbarConfigInterface = {
    suppressScrollX: true
};

@NgModule({
  imports: [
    CommonModule,
    PerfectScrollbarModule,
    RoutingModule
  ],
  exports: [
    RoutingModule,
    PerfectScrollbarModule
  ],
  declarations: [
    LoginLayoutComponent,
    HomeLayoutComponent,
    HeaderComponent,
    SidebarComponent,
    FooterComponent,
    UserNavComponent,
    UserMenuComponent,
    NotificationComponent,
    SidemenuItemComponent
  ],
  providers: [
    {
      provide: PERFECT_SCROLLBAR_CONFIG,
      useValue: DEFAULT_PERFECT_SCROLLBAR_CONFIG
    }
  ]
})
export class CoreModule { }
