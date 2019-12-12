import { Component, OnInit, Input } from '@angular/core';
import { Observable, of } from 'rxjs'
import { ChartType, ChartDataSets, ChartOptions } from 'chart.js'
import { Label, Color } from 'ng2-charts';

import { CattleInfoChartData } from  '../../core/models/cattle-info.model';

@Component({
  selector: 'gadm-chart-card',
  templateUrl: './chart-card.component.html',
  styleUrls: ['./chart-card.component.scss']
})
export class ChartCardComponent implements OnInit {

  @Input() data: CattleInfoChartData;

  public chartOptions: ChartOptions = <ChartOptions>{
    scaleShowVerticalLines: false,
    responsive: true,
    maintainAspectRatio: false
  };

  public chartType:ChartType = 'bar'
  public chartDataSets: Observable<ChartDataSets[]>
  public chartLabels: Observable<Label[]>;
  public chartColors: Color[] = [{backgroundColor:['#222d32', '#114B5F', '#1A936F', '#88D498', '#C6DABF','#222d32', '#114B5F', '#1A936F', '#88D498', '#C6DABF','#222d32', '#114B5F', '#1A936F', '#88D498', '#C6DABF']}]
  public chartLegend:boolean = false;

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
    // /console.log(this.data)

    this.chartType = this.data.chartType;
    this.chartDataSets = this.data.chartDataSets;
    this.chartLabels = this.data.chartLabels;

    //this.chartLabels.subscribe(res => console.log(res))

    if(this.data.chartColors) this.chartColors = this.data.chartColors;
    if(this.data.chartLegend) this.chartLegend = this.data.chartLegend;

    if(this.data.chartOptions) {
      this.chartOptions = {...this.data.chartOptions}
      //console.log(this.chartOptions)
    };

  }

}
