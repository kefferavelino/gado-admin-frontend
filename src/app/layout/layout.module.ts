import { NgModule } from '@angular/core';
import { FormsModule } from '@angular/forms';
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

// import { PerfectScrollbarModule } from 'ngx-perfect-scrollbar';


@NgModule({
  imports: [
    CommonModule,
    RoutingModule,
    // PerfectScrollbarModule,
    SharedModule,
    FormsModule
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
  ]
})
export class LayoutModule { }
