import { Component, OnInit, ViewChild, Output, EventEmitter } from '@angular/core';
import { SwPush } from '@angular/service-worker';

import { switchMap } from 'rxjs/operators';
import { Subscription, combineLatest, of } from 'rxjs';

import { SidebarComponent } from '../sidebar/sidebar.component'

import { LayoutService } from 'src/app/core/services/layout.service';
import { AuthService } from 'src/app/core/auth.service';
import { UserService } from 'src/app/core/services/user.service';
import { FarmService } from 'src/app/core/services/farm.service';

import { User } from 'src/app/core/models/user.model'
import { Farm } from 'src/app/core/models/farm.model'

import { VAPID_PUBLIC_KEY, environment } from 'src/environments/environment'

@Component({
    selector: 'gadm-layout',
    templateUrl: './layout.component.html',
    styleUrls: ['./layout.component.scss'],
    standalone: false
})
export class LayoutComponent implements OnInit {

  setUpReady: boolean
  farmsSubscription: Subscription
  

  constructor(public layoutService: LayoutService,
              private userService: UserService,
              private farmService: FarmService,
              private auth: AuthService,
              private swPush: SwPush) { }

  @ViewChild(SidebarComponent, {static: true}) sidebar: SidebarComponent

  @Output() scroll = new EventEmitter<any>()

  ngOnInit() {

    const getUser$ = this.auth.user.pipe(
      switchMap(user => {       
        return this.userService.getUserByUid(user?.uid)
      })
    )

    const getFarms$ = getUser$.pipe(
      switchMap(user => {
        const ids = Array.isArray(user?.properties) ? user.properties : [];
        if (!ids.length) return of([] as any[]);
        return combineLatest(ids.map(property => this.farmService.getFarmByUid(property)))
      })
    )

    this.farmsSubscription = combineLatest([getUser$, getFarms$]).subscribe(([user,farms]) => {
      this.userService.setUser(user)
      this.farmService.initializeFarms(farms)
      this.subscribeToNotifications(user)
      this.setUpReady = true
    })


  }

  ngOnDestroy() {
    this.farmsSubscription?.unsubscribe()
  }

  
  subscribeToNotifications(user) {
    // Check if service workers are enabled and available
    if (!this.swPush.isEnabled) {
      console.log('Service workers are disabled or not supported - notifications will not be available');
      return;
    }

    // Only attempt to subscribe in production or when explicitly enabled
    if (!environment.production) {
      console.log('Push notifications are disabled in development mode');
      return;
    }

    this.swPush.requestSubscription({
        serverPublicKey: VAPID_PUBLIC_KEY
    })
    .then(sub => this.userService.updateNotificationList(sub, user))
    .catch(err => console.error("Could not subscribe to notifications", err));
}

}
