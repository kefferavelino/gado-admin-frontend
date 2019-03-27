import { Component, OnInit, Input } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { ContentHeader } from '../../core/models/content-header.model'
import { PageTitles } from '../../core/config/page-titles'

@Component({
  selector: 'gadm-content-header',
  templateUrl: './content-header.component.html',
  styleUrls: ['./content-header.component.scss']
})
export class ContentHeaderComponent implements OnInit {

  contentHeader: ContentHeader
  currentPage: string

  constructor(private route: ActivatedRoute) { }

  ngOnInit() {
    this.route.url.subscribe(url => {
      this.currentPage = url.toString().split(',')[0]
      this.contentHeader = PageTitles[this.currentPage]
    })
  }

}
