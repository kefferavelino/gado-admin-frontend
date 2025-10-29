import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';

@Component({
    selector: 'gadm-sidemenu-item',
    templateUrl: './sidemenu-item.component.html',
    styleUrls: ['./sidemenu-item.component.scss'],
    standalone: false
})
export class SidemenuItemComponent implements OnInit {

  @Input() menu;
  @Input() secondaryMenu = false;
  @Input() open = true;

  @Output() link = new EventEmitter()

  constructor() { }

  ngOnInit() {
  }

  calcMaxHeight() {
    if(this.menu.open) {
      return 96 * this.menu.sub.length;
    } else {
      return 0;
    }
  }

  emitClick(){
    this.link.emit(this.menu)
  }

  onLinkClick(menu){
    this.link.emit(this.menu)
  }
}
