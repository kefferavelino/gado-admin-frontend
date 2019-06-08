import { Component, OnInit, ViewChild, Output, EventEmitter } from '@angular/core';
import { SidebarComponent } from '../sidebar/sidebar.component'

import { DbService } from 'src/app/core/services/db.service';
import { LayoutService } from 'src/app/core/services/layout.service';

@Component({
  selector: 'gadm-layout',
  templateUrl: './layout.component.html',
  styleUrls: ['./layout.component.scss']
})
export class LayoutComponent implements OnInit {

  constructor(private dbService: DbService,
              private layoutService: LayoutService) { }

  @ViewChild(SidebarComponent) sidebar: SidebarComponent

  @Output() scroll = new EventEmitter<any>()

  ngOnInit() {
    this.dbService.initGlobaVariables()
  }

  ngOnDestroy() {
    this.dbService.destroyGlobaVariables()
  }

}
