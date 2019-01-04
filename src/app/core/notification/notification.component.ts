import { Component, OnInit, Input, HostListener, ElementRef } from '@angular/core';

import { notificationTypes } from './notification-types'

@Component({
  selector: 'gadm-notification',
  templateUrl: './notification.component.html',
  styleUrls: ['./notification.component.scss']
})
export class NotificationComponent implements OnInit {

  isOpen: boolean = false;

  notificationValue: number = 0;
  notificationType: any;

  @Input() notificationOption: string;
  @Input() notificationList: any[];

  @HostListener('document:click', ['$event', '$event.target'])
  onClick(event: MouseEvent, targetElement: HTMLElement) {
    if (!targetElement) {
      console.log(targetElement);
      return;

    }

    const clickedInside = this.elementRef.nativeElement.contains(targetElement);
    console.log(this.elementRef.nativeElement);
    console.log(targetElement);
    if (!clickedInside) {
      console.log(this.elementRef.nativeElement);
        console.log(targetElement);
        this.isOpen = false;
    }
  }


  constructor(private elementRef: ElementRef) {}

  ngOnInit() {
    this.notificationType = notificationTypes[this.notificationOption]
    this.notificationValue = this.notificationList.length;
  }

  toogleRead(notification: any){
    notification.read = !notification.read;
  }

  toogleReadAll() {
    this.notificationList.map(notification => notification.read = true)
  }

}
