import { Component, OnInit, OnChanges, OnDestroy, Input } from '@angular/core';
import { HttpClient } from '@angular/common/http';

import { Observable, Subscription, of, combineLatest } from 'rxjs'
import { retry } from 'rxjs/operators'

import { chartTypes } from '../../../core/config/dashboard-items'

import { CattleInfoChartData } from '../../../core/models/cattle-info.model'
import { FarmService } from 'src/app/core/services/farm.service';

import { API_URI } from 'src/environments/environment'

@Component({
  selector: 'gadm-animal-dam-performance',
  templateUrl: './animal-dam-performance.component.html',
  styleUrls: ['./animal-dam-performance.component.scss']
})
export class AnimalDamPerformanceComponent implements OnInit, OnChanges, OnDestroy {

  @Input() curAnimal: any

  private queryProperties = this.farmService.visibleFarms.join(',')

  calvingIntervalChart: Observable<CattleInfoChartData>
  insPerCalvingChart: Observable<CattleInfoChartData>

  metricsSubscription: Subscription

  metrics = []
  globalMetrics: any

  constructor(private http: HttpClient,
              private farmService: FarmService) { }

  ngOnInit() {
    this.metricsSubscription = combineLatest(
      this._getMetrics('first-calving-summary'),
      this._getMetrics('calving-interval-summary'),
      this._getMetrics('ins-per-calving-summary')
    ).subscribe(([firstCalving, calvingInterval, insPerCalving]) => {
      this.globalMetrics = {firstCalving, calvingInterval, insPerCalving}
      this.ngOnChanges()
    })
  }

  ngOnDestroy(){

  }

  ngOnChanges(){
    this.metrics = [
      {
        title: 'Idade: ',
        value: this.curAnimal.age,
      },
      {
        title: 'Qtde de Partos: ',
        value: this.curAnimal.calvingCount,
      },
      {
        title: 'Qtde de Inseminações: ',
        value: this.curAnimal.insCount,
      },
      {
        title: 'Idade Primeiro Parto: ',
        value: this.curAnimal.firstCalvingAge,
        breed: this.globalMetrics?.firstCalving[this.curAnimal.breed],
        total: this.globalMetrics?.firstCalving.total,
        better: (cur, ref) => cur < ref,
      },
      {
        title: 'Intervalo entre Partos: ',
        value: this.curAnimal.calvingInterval ? [...this.curAnimal.calvingInterval].pop().value : null,
        breed: this.globalMetrics?.calvingInterval[this.curAnimal.breed],
        total: this.globalMetrics?.calvingInterval.total,
        better: (cur, ref) => cur && (cur < ref),
      },
      {
        title: 'Inseminações por Parto: ',
        value: this.curAnimal.insPerCalving ? [...this.curAnimal.insPerCalving].pop().value: null,
        breed: this.globalMetrics?.insPerCalving[this.curAnimal.breed],
        total: this.globalMetrics?.insPerCalving.total,
        better: (cur, ref) => cur && (cur < ref),
      },
    ]

    this.calvingIntervalChart =
    of({
      ...chartTypes.evolutionChart,
      title: 'Intervalo entre Partos: ',
      dataSource: 'self',
      dataSourceType: 'evolutionChart',
      chartLabels: this.curAnimal.calvingInterval ? [...this.curAnimal.calvingInterval].map(val => val.date) : null,
      chartDataSets: [{data: this.curAnimal.calvingInterval && [...this.curAnimal.calvingInterval].map(val => val.value)}],
      chartColors: [{backgroundColor: '#114B5F'}]
    })

    this.insPerCalvingChart =
    of({
      ...chartTypes.evolutionChart,
      title: 'Inseminações por Parto: ',
      dataSource: 'self',
      dataSourceType: 'evolutionChart',
      chartLabels: [...this.curAnimal.insPerCalving].map(val => val.date),
      chartDataSets: [{data: [...this.curAnimal.insPerCalving].map(val => val.value)}],
      chartColors: [{backgroundColor: '#1A936F'}]
    })
  }



  private _getMetrics(dataType): Observable<any>{
    return this.http.get(`${API_URI}charts/${dataType}?properties=${this.queryProperties}&summarize=breed`).pipe(retry(3))
  }
}
