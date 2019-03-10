import { Component, OnInit, Input } from '@angular/core';

import { Observable, Subscription } from 'rxjs'

import * as moment from 'moment';
import 'moment/locale/pt-br';

import { CattleService } from '../../core/services/cattle.service'

import { Animal } from '../../core/models/animal.model'
import { CattleInfoIndexData } from '../../core/models/cattle-info.model'

import { GoogleChartInterface } from 'ng2-google-charts/google-charts-interfaces';

@Component({
  selector: 'gadm-cattle-info',
  templateUrl: './cattle-info.component.html',
  styleUrls: ['./cattle-info.component.scss']
})
export class CattleInfoComponent implements OnInit {

  //currentNow: string = '2018-01-12'
  @Input() cattleIndexes: Observable<CattleInfoIndexData[]>

  public barChartOptions:any = {
    scaleShowVerticalLines: false,
    responsive: true
  };
  public barChartLabels:string[] = ['2006', '2007', '2008', '2009', '2010', '2011', '2012'];
  public barChartType:string = 'bar';
  public barChartLegend:boolean = true;

  public barChartData:any[] = [
    {data: [65, 59, 80, 81, 56, 55, 40], label: 'Series A'},
    {data: [28, 48, 40, 19, 86, 27, 90], label: 'Series B'}
  ];

  // events
  public chartClicked(e:any):void {
    console.log(e);
  }

  public chartHovered(e:any):void {
    console.log(e);
  }

  public randomize():void {
    // Only Change 3 values
    let data = [
      Math.round(Math.random() * 100),
      59,
      80,
      (Math.random() * 100),
      56,
      (Math.random() * 100),
      40];
    let clone = JSON.parse(JSON.stringify(this.barChartData));
    clone[0].data = data;
    this.barChartData = clone;
  }

  constructor(private cattle: CattleService) { }

  ngOnInit() {
  }


}
