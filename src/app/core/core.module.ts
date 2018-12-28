import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { RoutingModule } from 'src/app/routing/routing.module';

import { LoginLayoutComponent } from './login-layout/login-layout.component';
import { HomeLayoutComponent } from './home-layout/home-layout.component';
import { HeaderComponent } from './header/header.component';
import { SidebarComponent } from './sidebar/sidebar.component';
import { FooterComponent } from './footer/footer.component';
import { UserNavComponent } from './user-nav/user-nav.component';

@NgModule({
  imports: [
    CommonModule,
    RoutingModule
  ],
  exports: [
    RoutingModule
  ],
  declarations: [LoginLayoutComponent, HomeLayoutComponent, HeaderComponent, SidebarComponent, FooterComponent, UserNavComponent]
})
export class CoreModule { }
