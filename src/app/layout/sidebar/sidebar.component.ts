import { Component, OnInit, Input } from '@angular/core';
import { sideMenu } from '../../core/services/menu-element'

@Component({
  selector: 'gadm-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent implements OnInit {

  @Input() iconOnly:boolean = false;
  public sideMenu = sideMenu;

  constructor() { }

  ngOnInit() {
  }

}
