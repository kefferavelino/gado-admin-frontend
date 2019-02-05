import { Injectable } from '@angular/core';
import { combineLatest, map, shareReplay } from 'rxjs/operators';
import { of } from 'rxjs'

import { dashboardItems } from '../../core/config/dashboard-items'
import { CattleService } from './cattle.service'

import { CattleInfoData, CattleInfoIndexData } from '../../core/models/cattle-info.model'

@Injectable({
  providedIn: 'root'
})
export class DashboardService {

  currentDate:string = '2018-06-01'

  private updatedDashboardPrivate: CattleInfoData[]

  private baseDashboard: CattleInfoData[] = <CattleInfoData[]>[
    {
      title: 'Plantel',
      color: 'color0',
      indexes: of([])
    },
    {
      title: 'Matrizes',
      color: 'color1',
      indexes: of([])
    },
    {
      title: 'Bezerros',
      color: 'color2',
      indexes: of([])
    },
    {
      title: 'Inseminações',
      color: 'color3',
      indexes: of([])
    },
  ]


  constructor(private cattle: CattleService) { }

  get updatedDashboard(): CattleInfoData[] {

    if(!this.updatedDashboardPrivate){
      this.updatedDashboardPrivate = this.baseDashboard

      this.updatedDashboard[0].indexes =
        this.cattle.cattle$(this.currentDate).pipe(
          combineLatest(
            this.cattle.adultCattle$(this.currentDate),
            this.cattle.dams$(this.currentDate),
            this.cattle.deathRate$(this.currentDate),
          ),
          map(([cattle, adultCattle, dams, deathRate]) => {
            return [
              <CattleInfoIndexData>{
                title: 'Rebanho Total',
                value: cattle.length,
                icon: 'icon-cattle',
                color: 'color2'
              },
              <CattleInfoIndexData>{
                title: 'Rebanho Adulto',
                value: adultCattle.length,
                icon: 'icon-cattle',
                color: 'color3'
              },
              <CattleInfoIndexData>{
                title: 'Matrizes',
                value: dams.length,
                icon: 'icon-venus',
                color: 'color1'
              },
              <CattleInfoIndexData>{
                title: 'Mortalidade',
                value: deathRate,
                icon: 'icon-plus',
                color: 'color2'
              },
            ]
          }),
          shareReplay(1)
        )

      this.updatedDashboard[1].indexes =
        this.cattle.calvingIntervalAverage$(this.currentDate).pipe(
          combineLatest(
            this.cattle.firstCalvingAgeAverage$(this.currentDate),
            this.cattle.pregnancyEffectivenessRate$(this.currentDate)
          ),
          map(([calvingIntervalAverage, firstCalvingAgeAverage, pregnancyEffectivenessRate]) => {
            return [
              <CattleInfoIndexData>{
                title: 'Int. entre Partos',
                value: calvingIntervalAverage,
                icon: 'icon-code',
                color: 'color2'
              },
              <CattleInfoIndexData>{
                title: 'Idade 1 Parto',
                value: firstCalvingAgeAverage,
                icon: 'icon-cattle',
                color: 'color3'
              },
              <CattleInfoIndexData>{
                title: 'Taxa Prenhez',
                value: pregnancyEffectivenessRate,
                icon: 'icon-venus',
                color: 'color1'
              },
              <CattleInfoIndexData>{
                title: 'Mort. Intrauterina',
                value: 0.1,
                icon: 'icon-plus',
                color: 'color2'
              },
            ]
          }),
          shareReplay(1)
        )

        this.updatedDashboard[2].indexes =
          this.cattle.calves$(this.currentDate).pipe(
            combineLatest(
              this.cattle.calvingRate$(this.currentDate),
              this.cattle.calfDeathsRate$(this.currentDate),
            ),
            map(([calves, calvingRate, calfDeathsRate]) => {
              return [
                <CattleInfoIndexData>{
                  title: 'Bezerros',
                  value: calves.length,
                  icon: 'icon-calf',
                  color: 'color2'
                },
                <CattleInfoIndexData>{
                  title: 'Taxa Natalidade',
                  value: calvingRate,
                  icon: 'icon-star',
                  color: 'color3'
                },
                <CattleInfoIndexData>{
                  title: 'Taxa Desmame',
                  value: 0.69,
                  icon: 'icon-venus',
                  color: 'color1'
                },
                <CattleInfoIndexData>{
                  title: 'Mortalidade pré-desmama',
                  value: calfDeathsRate,
                  icon: 'icon-plus',
                  color: 'color2'
                },
              ]
            }),
            shareReplay(1)
          )

          this.updatedDashboard[3].indexes =
            this.cattle.inseminatedCows$(this.currentDate).pipe(
              combineLatest(
                this.cattle.serviceRate$(this.currentDate),
                this.cattle.pregnancyEffectivenessRate$(this.currentDate),
                this.cattle.shotPerDam$(this.currentDate),
              ),
              map(([inseminatedCows, serviceRate, pregnancyEffectivenessRate, shotPerDam]) => {
                return [
                  <CattleInfoIndexData>{
                    title: 'Matrizes Inseminaas',
                    value: inseminatedCows.length,
                    icon: 'icon-tencent-weibo',
                    color: 'color2'
                  },
                  <CattleInfoIndexData>{
                    title: 'Taxa de Serviço',
                    value: serviceRate,
                    icon: 'icon-settings',
                    color: 'color3'
                  },
                  <CattleInfoIndexData>{
                    title: 'Taxa de Prenhez',
                    value: pregnancyEffectivenessRate,
                    icon: 'icon-calf',
                    color: 'color1'
                  },
                  <CattleInfoIndexData>{
                    title: 'Doses por Matrizes',
                    value: shotPerDam,
                    icon: 'icon-plus',
                    color: 'color2'
                  },
                ]
              }),
              shareReplay(1)
            )

    }

    return this.updatedDashboardPrivate
  }


/*

  get updatedDahsboard () :CattleInfoData[]{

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
*/

}
