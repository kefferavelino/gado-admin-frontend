import { Injectable } from '@angular/core';
import { combineLatest, map } from 'rxjs/operators';
import { of } from 'rxjs'

import { dashboardItems } from '../../core/config/dashboard-items'
import { CattleService } from './cattle.service'

import { CattleInfoData } from '../../core/models/cattle-info.model'

@Injectable({
  providedIn: 'root'
})
export class DashboardService {

  dashboardItems: CattleInfoData[] = <CattleInfoData[]>dashboardItems;
  currentDate:string

  constructor(private cattle: CattleService) { }

  updatedDahsboard () :CattleInfoData[]{

    this.currentDate = '2019-01-01'

    return [
      {
        title: 'Plantel',
        color: 'color0',
        indexes: [
          {
            title: 'Rebanho Total',
            value: this.cattle.cattle$(this.currentDate).pipe(map(cattle => cattle.length)),
            icon: 'icon-cattle',
            color: 'color2'
          },
          {
            title: 'Rebanho Adulto',
            value: this.cattle.adultCattle$(this.currentDate).pipe(map(cattle => cattle.length)),
            icon: 'icon-cattle',
            color: 'color3'
          },
          {
            title: 'Matrizes',
            value: this.cattle.dams$(this.currentDate).pipe(map(cattle => cattle.length)),
            icon: 'icon-venus',
            color: 'color1'
          },
          {
            title: 'Mortalidade',
            value: this.cattle.deathRate$(this.currentDate),
            icon: 'icon-plus',
            color: 'color2'
          }
        ],
        charts: [

        ]
      },
      {
        title: 'Matrizes',
        color: 'color1',
        indexes: [
          {
            title: 'Int. entre Partos',
            value: this.cattle.calvingIntervalAverage$(this.currentDate),
            icon: 'icon-code',
            color: 'color2'
          },
          {
            title: 'Idade 1 Parto',
            value: this.cattle.firstCalvingAgeAverage$(this.currentDate),
            icon: 'icon-tencent-weibo',
            color: 'color3'
          },
          {
            title: 'Taxa Prenhez',
            value: this.cattle.pregnancyEffectivenessRate$(this.currentDate),
            icon: 'icon-venus-mars',
            color: 'color1'
          },
          {
            title: 'Mort. Intrauterina',
            value: of(0.1),
            icon: 'icon-plus',
            color: 'color2'
          }
        ],
        charts: [

        ]
      },
      {
        title: 'Bezerros',
        color: 'color2',
        indexes: [
          {
            title: 'Bezerros',
            value: this.cattle.calves$(this.currentDate).pipe(map(cattle => cattle.length)),
            icon: 'icon-calf',
            color: 'color2'
          },
          {
            title: 'Taxa Natalidade',
            value: this.cattle.calvingRate$(this.currentDate),
            icon: 'icon-star',
            color: 'color3'
          },
          {
            title: 'Taxa desmame',
            value: of(0.69),
            icon: 'icon-thumbs-up',
            color: 'color1'
          },
          {
            title: 'Mortalidade pre-desmama',
            value: this.cattle.calfDeathsRate$(this.currentDate),
            icon: 'icon-plus',
            color: 'color2'
          }
        ],
        charts: [

        ]
      },
      {
        title: 'Inseminações',
        color: 'color3',
        indexes: [
          {
            title: 'Matrizes Inseminadas',
            value: this.cattle.inseminatedCows$(this.currentDate).pipe(map(cattle => cattle.length)),
            icon: 'icon-tencent-weibo',
            color: 'color2'
          },
          {
            title: 'Taxa Serviço',
            value: this.cattle.serviceRate$(this.currentDate),
            icon: 'icon-settings',
            color: 'color3'
          },
          {
            title: 'Taxa Prenhez',
            value: this.cattle.pregnancyEffectivenessRate$(this.currentDate),
            icon: 'icon-calf',
            color: 'color1'
          },
          {
            title: 'Doses por Matriz',
            value: this.cattle.shotPerDam$(this.currentDate),
            icon: 'icon-plus',
            color: 'color2'
          }
        ],
        charts: [

        ]
      }
    ]
  }
}
