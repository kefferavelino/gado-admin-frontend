import { Component, OnInit, Input, HostListener, ElementRef } from '@angular/core';
import { userFake } from '../../core/services/user-fake'
import { BehaviorSubject } from 'rxjs';

import { AuthService } from '../../core/auth.service'
import { UserService } from '../../core/services/user.service'

import { User } from 'src/app/core/models/user.model'

@Component({
    selector: 'gadm-user-menu',
    templateUrl: './user-menu.component.html',
    styleUrls: ['./user-menu.component.scss'],
    standalone: false
})
export class UserMenuComponent implements OnInit {

  isOpen: boolean = false;

  user: User
  user$: BehaviorSubject<User>

  @Input() currentUser = null;
  @HostListener('document:click', ['$event', '$event.target'])
  onClick(event: MouseEvent, targetElement: HTMLElement) {
    if (!targetElement) {
      return;
    }
    const clickedInside = this.elementRef.nativeElement.contains(targetElement);
    if (!clickedInside) {
        this.isOpen = false;
    }
  }

  constructor(private elementRef: ElementRef,
              private authService: AuthService,
              private userService: UserService) {}

  ngOnInit() {
    this.currentUser = userFake;
    this.user = this.userService.user
    this.user$ = this.userService.user$
  }

  closeMenu() {
    this.isOpen = false;
  }

  logout(){
    this.authService.logout()
  }

  logUser() {
    this.closeMenu()
    console.log(this.user)
  }

}
