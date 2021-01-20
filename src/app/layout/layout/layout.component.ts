import { Component, OnInit, ViewChild, Output, EventEmitter } from '@angular/core';

import { switchMap } from 'rxjs/operators';
import { Subscription, combineLatest } from 'rxjs';

import { SidebarComponent } from '../sidebar/sidebar.component'

import { LayoutService } from 'src/app/core/services/layout.service';
import { AuthService } from 'src/app/core/auth.service';
import { UserService } from 'src/app/core/services/user.service';
import { FarmService } from 'src/app/core/services/farm.service';

import { User } from 'src/app/core/models/user.model'
import { Farm } from 'src/app/core/models/farm.model'


@Component({
  selector: 'gadm-layout',
  templateUrl: './layout.component.html',
  styleUrls: ['./layout.component.scss']
})
export class LayoutComponent implements OnInit {

  setUpReady: boolean
  farmsSubscription: Subscription

  constructor(public layoutService: LayoutService,
              private userService: UserService,
              private farmService: FarmService,
              private auth: AuthService) { }

  @ViewChild(SidebarComponent, {static: true}) sidebar: SidebarComponent

  @Output() scroll = new EventEmitter<any>()

  ngOnInit() {

    const getUser$ = this.auth.user.pipe(
      switchMap(user => this.userService.getUserByUid(user?.uid))
    )

    const getFarms$ = getUser$.pipe(
      switchMap(user => {
        return combineLatest (user.properties.map(property => this.farmService.getFarmByUid(property)))
      })
    )

    this.farmsSubscription = combineLatest([getUser$, getFarms$]).subscribe(([user,farms]) => {
      this.userService.setUser(user)
      this.farmService.initializeFarms(farms)
      this.setUpReady = true
    })
  }

  ngOnDestroy() {
    this.farmsSubscription?.unsubscribe()
  }

}
