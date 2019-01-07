import { Component, OnInit } from '@angular/core';

import { CattleService } from 'src/app/core/services/cattle.service';


@Component({
  selector: 'gadm-home-layout',
  templateUrl: './home-layout.component.html',
  styleUrls: ['./home-layout.component.scss']
})
export class HomeLayoutComponent implements OnInit {

  constructor(private cattleService: CattleService) { }

  ngOnInit() {
    this.cattleService.initGlobaVariables()
  }

  ngOnDestroy() {
    this.cattleService.destroyGlobaVariables()
  }

}
