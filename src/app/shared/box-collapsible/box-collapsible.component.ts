import { Component, OnInit, Input } from '@angular/core';

@Component({
  selector: 'gadm-box-collapsible',
  templateUrl: './box-collapsible.component.html',
  styleUrls: ['./box-collapsible.component.scss']
})
export class BoxCollapsibleComponent implements OnInit {

  constructor() { }

  isVisible: boolean = true;
  @Input() title: string;

  ngOnInit() {
  }

}
