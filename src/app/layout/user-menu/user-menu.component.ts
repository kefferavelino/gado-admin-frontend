import { Component, OnInit, Input, HostListener, ElementRef } from '@angular/core';
import { userFake } from '../../core/services/user-fake'

import { AuthService } from '../../core/auth.service'
import { UserService } from '../../core/services/user.service'

@Component({
  selector: 'gadm-user-menu',
  templateUrl: './user-menu.component.html',
  styleUrls: ['./user-menu.component.scss']
})
export class UserMenuComponent implements OnInit {

  isOpen: boolean = false;

  user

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
    this.userService.user.subscribe(user => this.user = user)
  }

  logout(){
    this.authService.logout()
  }

  logUser() {
    console.log(this.user)
  }

}
