import { Component, OnInit } from '@angular/core';

import { CattleService } from 'src/app/core/services/cattle.service';

@Component({
  selector: 'gadm-layout',
  templateUrl: './layout.component.html',
  styleUrls: ['./layout.component.scss']
})
export class LayoutComponent implements OnInit {

  constructor(private cattleService: CattleService) { }

  ngOnInit() {
    this.cattleService.initGlobaVariables()
  }

  ngOnDestroy() {
    this.cattleService.destroyGlobaVariables()
  }

}
