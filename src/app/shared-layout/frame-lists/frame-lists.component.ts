import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';

@Component({
    selector: 'gadm-frame-lists',
    templateUrl: './frame-lists.component.html',
    styleUrls: ['./frame-lists.component.scss'],
    standalone: false
})
export class FrameListsComponent implements OnInit {

  @Input() buttons: any
  @Output() action = new EventEmitter<string>()

  constructor() { }

  ngOnInit() {
  }

}
