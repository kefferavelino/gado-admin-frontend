import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { FormControl } from '@angular/forms';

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
  summaryOptions = [
    {value: 'breed', display: 'Raça'},
    {value: 'sex', display: 'Sexo'},
    {value: 'class', display: 'Classe'},
    {value: 'lot', display: 'Lote'},
    {value: 'breeder', display: 'Criador'},
    {value: 'brand', display: 'Marca'},
  ]

  @Output() summaryBy = new EventEmitter<string>()

  summaryByForm = new FormControl('breed')

  public chartOptions: ChartOptions = <ChartOptions>{
    scaleShowVerticalLines: false,
    responsive: true,
    maintainAspectRatio: false
  };

  public chartType:ChartType = 'bar'
  public chartDataSets: Observable<ChartDataSets[]>
  public chartLabels: Observable<Label[]>;
  public chartColors: Color[] = [
    { backgroundColor:[
      '#222d32', '#114B5F', '#1A936F', '#88D498', '#C6DABF','#222d32', '#114B5F', '#1A936F', '#88D498', '#C6DABF','#222d32', '#114B5F', '#1A936F', '#88D498', '#C6DABF'
    ]}
  ]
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
    //this.summaryByForm.setValue({value: 'breed', display: 'Raça'})

    this.chartType = this.data.chartType;
    this.chartDataSets = this.data.chartDataSets;
    this.chartLabels = this.data.chartLabels;

    if(this.data.chartColors) this.chartColors = this.data.chartColors;
    if(this.data.chartLegend) this.chartLegend = this.data.chartLegend;

    if(this.data.chartOptions) {
      this.chartOptions = {...this.data.chartOptions}
    }

    this.summaryByForm.valueChanges.subscribe(
      value => this.summaryBy.emit(value)
    )

  }

}
