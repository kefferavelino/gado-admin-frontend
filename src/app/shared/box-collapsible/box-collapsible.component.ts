import { Component, OnInit, Input } from '@angular/core';

@Component({
  selector: 'gadm-box-collapsible',
  templateUrl: './box-collapsible.component.html',
  styleUrls: ['./box-collapsible.component.scss']
})
export class BoxCollapsibleComponent implements OnInit {

  constructor() { }

  isVisible: boolean = true;
  @Input() collapsible?: boolean = true;
  @Input() title: string;
  @Input() color: 'color0' | 'color1' | 'color2' | 'color3' | 'color4';

  ngOnInit() {
    console.log(this.collapsible)
  }

}
