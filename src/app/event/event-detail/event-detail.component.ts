import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';

import { BasicEvent } from 'src/app/core/models/events.model'


@Component({
  selector: 'gadm-event-detail',
  templateUrl: './event-detail.component.html',
  styleUrls: ['./event-detail.component.scss']
})
export class EventDetailComponent implements OnInit {

  constructor() { }

  @Input() header: string
  @Output() save = new EventEmitter<any>()
  @Output() refresh = new EventEmitter<any>()
  @Output() exit = new EventEmitter<any>()
  @Output() navPrev = new EventEmitter<any>()
  @Output() navNext = new EventEmitter<any>()

  ngOnInit() {
  }

}
