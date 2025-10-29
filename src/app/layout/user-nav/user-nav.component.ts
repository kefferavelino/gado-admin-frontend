import { Component, OnInit, Input, HostListener, ElementRef } from '@angular/core';

import { AuthService } from '../../core/auth.service'

import { ToolbarHelpers } from '../../core/services/toolbar.helpers';


@Component({
    selector: 'gadm-user-nav',
    templateUrl: './user-nav.component.html',
    styleUrls: ['./user-nav.component.scss'],
    standalone: false
})
export class UserNavComponent implements OnInit {

  isOpen: boolean = false;
  toolbarHelpers = ToolbarHelpers;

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
              private authService: AuthService) {}

  ngOnInit() {
  }



}
