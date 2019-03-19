import { of } from 'rxjs'
import { CattleInfoData, CattleInfoIndexData, CattleInfoChartData } from '../../core/models/cattle-info.model'

export const dashboardItems: CattleInfoData[] = [
  {
    title: 'Plantel',
    color: 'color0',
    indexes: of([
      <CattleInfoIndexData>{
        title: 'Rebanho Total',
        value: 490,
        icon: 'icon-cattle',
        color: 'color2'
      },
      <CattleInfoIndexData>{
        title: 'Rebanho Adulto',
        value: 350,
        icon: 'icon-cattle',
        color: 'color3'
      },
      <CattleInfoIndexData>{
        title: 'Matrizes',
        value: 254,
        icon: 'icon-venus',
        color: 'color1'
      },
      <CattleInfoIndexData>{
        title: 'Mortalidade',
        value: 0.035,
        icon: 'icon-plus',
        color: 'color2'
      }
    ]),
    charts: of([
            <CattleInfoChartData>{
              title: 'Raças',
              chartType: 'doughnut',
              chartLabels: ['AA', 'CR', 'NE', 'XXA', 'XX'],
              chartDataSets: [{ data: [100, 43, 190, 2, 148] }]
            },
            <CattleInfoChartData>{
              title: 'Classes',
              chartType: 'bar',
              chartLabels: ['BA', 'BO', 'GAR', 'NA', 'PSO', 'RUF', 'TO', 'TOR', 'VPA', 'VSO'],
              chartDataSets: [{ data: [68, 79, 29, 75, 64, 2, 4, 6, 140, 16] }]
            }
          ])
  },
  {
    title: 'Matrizes',
    color: 'color1',
    indexes: of([
      <CattleInfoIndexData>{
        title: 'Int. entre Partos',
        value: 1.4,
        icon: 'icon-code',
        color: 'color2'
      },
      <CattleInfoIndexData>{
        title: 'Idade 1 Parto',
        value: 3.21,
        icon: 'icon-tencent-weibo',
        color: 'color3'
      },
      <CattleInfoIndexData>{
        title: 'Taxa Prenhez',
        value: 0.67,
        icon: 'icon-venus-mars',
        color: 'color1'
      },
      <CattleInfoIndexData>{
        title: 'Mort. Intrauterina',
        value: 0.1,
        icon: 'icon-plus',
        color: 'color2'
      }
    ]),
    charts: of([

    ])
  },
  {
    title: 'Bezerros',
    color: 'color2',
    indexes: of([
      <CattleInfoIndexData>{
        title: 'Bezerros',
        value: 135,
        icon: 'icon-calf',
        color: 'color2'
      },
      <CattleInfoIndexData>{
        title: 'Taxa Natalidade',
        value: 0.52,
        icon: 'icon-star',
        color: 'color3'
      },
      <CattleInfoIndexData>{
        title: 'Taxa desmame',
        value: 0.69,
        icon: 'icon-thumbs-up',
        color: 'color1'
      },
      <CattleInfoIndexData>{
        title: 'Mortalidade pre-desmama',
        value: 0.03,
        icon: 'icon-plus',
        color: 'color2'
      }
    ]),
    charts: of([

    ])
  },
  {
    title: 'Inseminações',
    color: 'color3',
    indexes: of([
      <CattleInfoIndexData>{
        title: 'Matrizes Inseminadas',
        value: 192,
        icon: 'icon-tencent-weibo',
        color: 'color2'
      },
      <CattleInfoIndexData>{
        title: 'Taxa Serviço',
        value: 1.25,
        icon: 'icon-settings',
        color: 'color3'
      },
      <CattleInfoIndexData>{
        title: 'Taxa Prenhez',
        value: 0.71,
        icon: 'icon-calf',
        color: 'color1'
      },
      <CattleInfoIndexData>{
        title: 'Doses por Matriz',
        value: 1.38,
        icon: 'icon-plus',
        color: 'color2'
      }
    ]),
    charts: of([

    ])
  }
]
