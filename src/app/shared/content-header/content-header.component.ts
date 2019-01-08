import { Component, OnInit, Input } from '@angular/core';

import { ContentHeader } from '../../core/models/content-header.model'

@Component({
  selector: 'gadm-content-header',
  templateUrl: './content-header.component.html',
  styleUrls: ['./content-header.component.scss']
})
export class ContentHeaderComponent implements OnInit {

  @Input() contentHeader: ContentHeader

  constructor() { }

  ngOnInit() {
  }

}
