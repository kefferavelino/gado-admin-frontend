import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RoutingModule } from 'src/app/routing/routing.module';

import { SharedModule } from 'src/app/shared/shared.module';


import { LayoutComponent } from './layout/layout.component';
import { HeaderComponent } from './header/header.component';
import { SidebarComponent } from './sidebar/sidebar.component';
import { FooterComponent } from './footer/footer.component';
import { UserNavComponent } from './user-nav/user-nav.component';
import { UserMenuComponent } from './user-menu/user-menu.component';
import { NotificationComponent } from './notification/notification.component';
import { SidemenuItemComponent } from './sidemenu-item/sidemenu-item.component';

import { PerfectScrollbarModule } from 'ngx-perfect-scrollbar';
import { PERFECT_SCROLLBAR_CONFIG } from 'ngx-perfect-scrollbar';
import { PerfectScrollbarConfigInterface } from 'ngx-perfect-scrollbar';

const DEFAULT_PERFECT_SCROLLBAR_CONFIG: PerfectScrollbarConfigInterface = {
    suppressScrollX: true
};


@NgModule({
  imports: [
    CommonModule,
    RoutingModule,
    PerfectScrollbarModule,
    SharedModule
  ],
  declarations: [
    LayoutComponent,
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
export class LayoutModule { }
