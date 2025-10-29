import { Component, OnInit, Input } from '@angular/core';
import { sideMenu } from '../../core/config/menu-elements'

@Component({
    selector: 'gadm-sidebar',
    templateUrl: './sidebar.component.html',
    styleUrls: ['./sidebar.component.scss'],
    standalone: false
})
export class SidebarComponent implements OnInit {

  @Input() iconOnly:boolean = false;
  public sideMenu = sideMenu;
  public sidebarShown: boolean = false;

  constructor() { }

  ngOnInit() {
  }

  onLinkClick(menu){
    console.log(menu)
  }

}
