import { Component, OnInit, Input } from '@angular/core';

import { CattleInfoMetricsData } from  '../../core/models/cattle-info.model';

@Component({
    selector: 'gadm-metric-card',
    templateUrl: './metric-card.component.html',
    styleUrls: ['./metric-card.component.scss'],
    standalone: false
})
export class MetricCardComponent implements OnInit {

  @Input() data: CattleInfoMetricsData;

  constructor() { }

  ngOnInit() {
  }

}
