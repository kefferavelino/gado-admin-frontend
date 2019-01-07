import { Component, OnInit } from '@angular/core';

import { CattleService } from 'src/app/core/services/cattle.service';

import { PageTitles } from '../services/feature-page-titles'

@Component({
  selector: 'gadm-home-layout',
  templateUrl: './home-layout.component.html',
  styleUrls: ['./home-layout.component.scss']
})
export class HomeLayoutComponent implements OnInit {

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
