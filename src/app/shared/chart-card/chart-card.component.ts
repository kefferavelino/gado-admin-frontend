import { Component, OnInit, Input } from '@angular/core';
import { ChartType,ChartDataSets } from 'chart.js'
import { Label, Color } from 'ng2-charts';

import { CattleInfoChartData } from  '../../core/models/cattle-info.model';

@Component({
  selector: 'gadm-chart-card',
  templateUrl: './chart-card.component.html',
  styleUrls: ['./chart-card.component.scss']
})
export class ChartCardComponent implements OnInit {

  @Input() data: CattleInfoChartData;

  public chartOptions:any = {
    scaleShowVerticalLines: false,
    responsive: true,
    maintainAspectRatio: false
  };

  public chartLegend:boolean = true;
  public chartLabels:Label[] = [];
  public chartType:ChartType = 'bar'
  public chartData: ChartDataSets[] = [{ data: [] }]
  public colors: Color[] = [{backgroundColor:['#222d32', '#114B5F', '#1A936F', '#88D498', '#C6DABF', '#F3E9D2','#222d32', '#114B5F', '#1A936F', '#88D498', '#C6DABF', '#F3E9D2']}]
  // events
  public chartClicked(e:any):void {
    // console.log(e);
  }

  public chartHovered(e:any):void {
    // console.log(e);
  }

  constructor() {

  }

  ngOnInit() {
    //console.log(this.data)

    this.chartLabels = this.data.chartLabels;
    this.chartType = this.data.chartType;
    this.chartData = this.data.chartDataSets;

  }

}
