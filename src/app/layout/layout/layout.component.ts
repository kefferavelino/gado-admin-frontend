import { Component, OnInit, ViewChild } from '@angular/core';
import { SidebarComponent } from '../sidebar/sidebar.component'

import { DbService } from 'src/app/core/services/db.service';

@Component({
  selector: 'gadm-layout',
  templateUrl: './layout.component.html',
  styleUrls: ['./layout.component.scss']
})
export class LayoutComponent implements OnInit {

  constructor(private dbService: DbService) { }
  @ViewChild(SidebarComponent) sidebar: SidebarComponent

  ngOnInit() {
    this.dbService.initGlobaVariables()
  }

  ngOnDestroy() {
    this.dbService.destroyGlobaVariables()
  }

}
