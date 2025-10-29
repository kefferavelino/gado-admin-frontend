import { Component, OnInit, OnChanges, Input, HostListener, ElementRef } from '@angular/core';

import { notificationTypes } from '../../core/config/notification-types'

@Component({
    selector: 'gadm-notification',
    templateUrl: './notification.component.html',
    styleUrls: ['./notification.component.scss'],
    standalone: false
})
export class NotificationComponent implements OnInit, OnChanges {

  isOpen: boolean = false;

  notificationValue: number = 0;
  notificationType: any;
  notifications: any;

  @Input() notificationOption: string;
  @Input() notificationList: any[];

  @HostListener('document:click', ['$event', '$event.target'])
  onClick(event: MouseEvent, targetElement: HTMLElement) {
    if (!targetElement) {
      console.log(targetElement);
      return;
    }
    const clickedInside = this.elementRef.nativeElement.contains(targetElement);
    if (!clickedInside) {
      this.isOpen = false;
    } else {
      this.sortUnreadFirst(this.notificationList);
      this.notificationValue = this.notificationList.filter(notification => notification.read === false ).length;
    }
  }


  constructor(private elementRef: ElementRef) {}

  ngOnInit() {
    this.notificationType = notificationTypes[this.notificationOption]
    this.notificationValue = this.notificationList.filter(notification => notification.read === false ).length;
  }

  ngOnChanges() {
  }

  toogleRead(notification: any){
    notification.read = !notification.read;
  }

  toogleReadAll() {
    this.notificationList.map(notification => notification.read = true)
  }

  sortUnreadFirst(notificationList) {
    return notificationList.sort((x, y) => {
      return (x.read === y.read)? 0 : x.read ? 1 : -1;
    })
  }

}
