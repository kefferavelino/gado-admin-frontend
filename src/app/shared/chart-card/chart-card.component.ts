import { Component, OnInit, OnDestroy, Input, Output, EventEmitter } from '@angular/core';
import { FormControl } from '@angular/forms';

import { Observable, Subscription } from 'rxjs'

import { CattleInfoChartData } from  '../../core/models/cattle-info.model';

@Component({
  selector: 'gadm-chart-card',
  templateUrl: './chart-card.component.html',
  styleUrls: ['./chart-card.component.scss']
})
export class ChartCardComponent implements OnInit, OnDestroy {

  private colors = ['#222d32', '#114B5F', '#1A936F', '#88D498', '#C6DABF']


  @Input() data: Observable<CattleInfoChartData>;
  @Input() hideSpanSelector: boolean

  formSubscription: Subscription

  //summaryBy options
  summaryOptions = [
    {value: 'breed', display: 'Raça'},
    {value: 'sex', display: 'Sexo'},
    {value: 'class', display: 'Classe'},
    {value: 'lot', display: 'Lote'},
    {value: 'breeder', display: 'Criador'},
    {value: 'brand', display: 'Marca'},
  ]
  @Output() summaryBy = new EventEmitter<string>()
  @Output() span = new EventEmitter<string>()

  summaryByForm = new FormControl('breed')

  public default = {
    options: {
      //scaleShowVerticalLines: false,
      //responsive: true,
      //maintainAspectRatio: false,
      backgroundColor:[...this.colors],
      animation : false,
      tension: 0.3,
    },
    type: 'bar',
    datasets: [{data: []}],
    labels: [],
    colors: [
      { backgroundColor:[...this.colors]}
    ],
    legend: false,

  }

  // events
  public chartClicked(e:any):void {
    //console.log(e);
  }

  public chartHovered(e:any):void {
    // console.log(e);
  }

  constructor() {
  }

  emitSpan(span){
    this.span.emit(span)
  }

  ngOnInit() {
    this.formSubscription = this.summaryByForm.valueChanges.subscribe(
      value => this.summaryBy.emit(value)
    )
    //this.data.subscribe(data=> console.log(data))
  }

  ngOnDestroy() {
    this.formSubscription?.unsubscribe()
  }

  concatOptions(options, color){
    //console.log({...this.default.options, ...options, ...color})
    return color
    ? {...this.default.options, ...options, ...color}
    : {...this.default.options, ...options}
  }

}
