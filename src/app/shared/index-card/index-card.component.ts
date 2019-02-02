import { Component, OnInit, Input } from '@angular/core';

import { CattleInfoIndexData } from  '../../core/models/cattle-info.model';

@Component({
  selector: 'gadm-index-card',
  templateUrl: './index-card.component.html',
  styleUrls: ['./index-card.component.scss']
})
export class IndexCardComponent implements OnInit {

  @Input() data: CattleInfoIndexData;

  constructor() { }

  ngOnInit() {
  }

}
