import { Component, OnInit } from '@angular/core';

import { CattleService } from 'src/app/core/services/cattle.service';

import { PageTitles } from '../../core/config/feature-page-titles'

@Component({
  selector: 'gadm-layout',
  templateUrl: './layout.component.html',
  styleUrls: ['./layout.component.scss']
})
export class LayoutComponent implements OnInit {

  pageTitles = PageTitles

  constructor(private cattleService: CattleService) { }

  ngOnInit() {
    this.cattleService.initGlobaVariables()
    console.log(this.pageTitles['dashboard'])
  }

  ngOnDestroy() {
    this.cattleService.destroyGlobaVariables()
  }

}
