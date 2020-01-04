import { Component, OnInit, OnChanges, Input } from '@angular/core';
import { Observable, combineLatest, of } from 'rxjs'
import { map, switchMap } from 'rxjs/operators'
import * as moment from 'moment';

import { chartTypes } from '../../../core/config/dashboard-items'

import { CattleInfoChartData } from '../../../core/models/cattle-info.model'

import { Animal, Sire } from 'src/app/core/models/animal.model'

@Component({
  selector: 'gadm-animal-dam-performance',
  templateUrl: './animal-dam-performance.component.html',
  styleUrls: ['./animal-dam-performance.component.scss']
})
export class AnimalDamPerformanceComponent implements OnInit, OnChanges {

  @Input() curAnimal: any

  calvingIntervalChart: Observable<CattleInfoChartData>
  insPerCalvingChart: Observable<CattleInfoChartData>


  metrics = []

  constructor() { }

  ngOnInit() {


    }

    ngOnChanges(){
      this.metrics = [
        {
          title: 'Qtde de Partos: ',
          value: this.curAnimal.calvingCount
        },
        {
          title: 'Qtde de Inseminações: ',
          value: this.curAnimal.insCount
        },
        {
          title: 'Idade Primeiro Parto: ',
          value: this.curAnimal.firstCalvingAge
        },
        {
          title: 'Intervalo entre Partos: ',
          value: [...this.curAnimal.calvingInterval].pop().value
        },
        {
          title: 'Inseminações por Parto: ',
          value: [...this.curAnimal.insPerCalving].pop().value
        },
      ]

      this.calvingIntervalChart =
           of({
            ...chartTypes.evolutionChart,
            title: 'Intervalo entre Partos: ',
            dataSource: 'self',
            dataSourceType: 'evolutionChart',
            chartLabels: [...this.curAnimal.calvingInterval].map(val => val.date),
            chartDataSets: [{data: [...this.curAnimal.calvingInterval].map(val => val.value)}],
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
}
