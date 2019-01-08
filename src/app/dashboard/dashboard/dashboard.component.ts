import { Component, OnInit } from '@angular/core';

import { ContentHeader } from '../../core/models/content-header.model'
import { PageTitles } from '../../core/config/page-titles'

@Component({
  selector: 'gadm-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {

  contentHeader:ContentHeader = PageTitles['dashboard']


  constructor() { }

  ngOnInit() {
  }

}
