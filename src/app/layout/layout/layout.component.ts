import { Component, OnInit, ViewChild, Output, EventEmitter } from '@angular/core';
import { SidebarComponent } from '../sidebar/sidebar.component'

import { LayoutService } from 'src/app/core/services/layout.service';

@Component({
  selector: 'gadm-layout',
  templateUrl: './layout.component.html',
  styleUrls: ['./layout.component.scss']
})
export class LayoutComponent implements OnInit {

  constructor(public layoutService: LayoutService) { }

  @ViewChild(SidebarComponent, {static: true}) sidebar: SidebarComponent

  @Output() scroll = new EventEmitter<any>()

  ngOnInit() {
  }

  ngOnDestroy() {
  }

}
