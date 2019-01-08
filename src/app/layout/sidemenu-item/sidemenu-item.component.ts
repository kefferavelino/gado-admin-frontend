import { Component, OnInit, Input } from '@angular/core';

@Component({
  selector: 'gadm-sidemenu-item',
  templateUrl: './sidemenu-item.component.html',
  styleUrls: ['./sidemenu-item.component.scss']
})
export class SidemenuItemComponent implements OnInit {

  @Input() menu;
  @Input() secondaryMenu = false;
  @Input() open = true;

  constructor() { }

  ngOnInit() {
  }

}
