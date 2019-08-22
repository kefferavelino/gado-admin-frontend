import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'gadm-frame-detail',
  templateUrl: './frame-detail.component.html',
  styleUrls: ['./frame-detail.component.scss']
})
export class FrameDetailComponent implements OnInit {

  constructor() { }

  @Input() header: string
  @Input() inactive: boolean
  @Output() action = new EventEmitter<any>()

  ngOnInit() {
  }

}
