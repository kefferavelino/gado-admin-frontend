import { Component, OnInit, OnDestroy, Input } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs'

import { ContentHeader } from '../../core/models/content-header.model'
import { PageTitles } from '../../core/config/page-titles'

@Component({
    selector: 'gadm-content-header',
    templateUrl: './content-header.component.html',
    styleUrls: ['./content-header.component.scss'],
    standalone: false
})
export class ContentHeaderComponent implements OnInit, OnDestroy {

  contentHeader: ContentHeader
  currentPage: string
  urlSubscription: Subscription

  constructor(private route: ActivatedRoute) { }

  ngOnInit() {
    this.route.url.subscribe(url => {
      this.currentPage = url.toString().split(',')[0]
      this.contentHeader = PageTitles[this.currentPage]
    })
  }

  ngOnDestroy(){
    this.urlSubscription?.unsubscribe()
  }

}
