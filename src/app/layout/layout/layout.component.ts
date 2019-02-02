import { Component, OnInit } from '@angular/core';

import { DbService } from 'src/app/core/services/db.service';

@Component({
  selector: 'gadm-layout',
  templateUrl: './layout.component.html',
  styleUrls: ['./layout.component.scss']
})
export class LayoutComponent implements OnInit {

  constructor(private dbService: DbService) { }

  ngOnInit() {
    this.dbService.initGlobaVariables()
  }

  ngOnDestroy() {
    this.dbService.destroyGlobaVariables()
  }

}
