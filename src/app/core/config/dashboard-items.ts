import { of } from 'rxjs'
import { CattleInfoData, CattleInfoIndexData, CattleInfoChartData } from '../../core/models/cattle-info.model'

export const dashboardItems: CattleInfoData[] = [
  {
    title: 'Plantel',
    color: 'color0',
    indexes: [
      <CattleInfoIndexData>{
        title: 'Rebanho Total',
        value: undefined,
        icon: 'icon-cattle',
        color: 'color2'
      },
      <CattleInfoIndexData>{
        title: 'Rebanho Adulto',
        value: undefined,
        icon: 'icon-cattle',
        color: 'color3'
      },
      <CattleInfoIndexData>{
        title: 'Matrizes',
        value: undefined,
        icon: 'icon-venus',
        color: 'color1'
      },
      <CattleInfoIndexData>{
        title: 'Mortalidade',
        value: undefined,
        icon: 'icon-plus',
        color: 'color2'
      }
    ],
    charts: of([
      <CattleInfoChartData>{
        title: 'Raças',
        chartType: 'doughnut',
        chartLabels: ['AA', 'CR', 'NE', 'XXA', 'XX'],
        chartDataSets: [{ data: [100, 43, 190, 2, 148] }],
        chartLegend: true,
        chartOptions: {
          legend: {
            position: 'bottom'
          }
        }
      },
      <CattleInfoChartData>{
        title: 'Classes',
        chartType: 'horizontalBar',
        chartLabels: ['BA', 'BO', 'GAR', 'NA', 'PSO', 'RUF', 'TO', 'TOR', 'VPA', 'VSO'],
        chartDataSets: [{ data: [68, 79, 29, 75, 64, 2, 4, 6, 140, 16] }]
      }
    ])
  },
  {
    title: 'Matrizes',
    color: 'color1',
    indexes: [
      <CattleInfoIndexData>{
        title: 'Int. entre Partos',
        value: undefined,
        icon: 'icon-code',
        color: 'color2'
      },
      <CattleInfoIndexData>{
        title: 'Idade 1 Parto',
        value: undefined,
        icon: 'icon-tencent-weibo',
        color: 'color3'
      },
      <CattleInfoIndexData>{
        title: 'Taxa Prenhez',
        value: undefined,
        icon: 'icon-venus-mars',
        color: 'color1'
      },
      <CattleInfoIndexData>{
        title: 'Mort. Intrauterina',
        value: undefined,
        icon: 'icon-plus',
        color: 'color2'
      }
    ],
    charts: of([
      <CattleInfoChartData>{
        title: 'Evolução Matrizes',
        chartType: 'line',
        chartLabels: ['2010', '2011', '2012', '2013', '2014', '2015', '2016', '2017', '2018', '2019'],
        chartDataSets: [{ data: [200, 205, 198, 230, 230, 180, 200, 201, 230, 230 ] }],
        chartColors: [{backgroundColor:'#114B5F'}],
        chartOptions: {
          scales: {
            yAxes: [{
              ticks:{
                beginAtZero: true
              }
            }],
            xAxes: [{
               categoryPercentage: 1.0,
               barPercentage: 1.0
           }]
          }
        }
      },
      <CattleInfoChartData>{
        title: 'Int. Entre Partos X Raça',
        chartType: 'horizontalBar',
        chartLabels: ['AA', 'CR', 'NE', 'XXA', 'XX'],
        chartDataSets: [{ data: [1.1, 1.7, 1.6, 1.05, 1.01] }],
        chartOptions: {
          scales: {
            xAxes: [{
              ticks:{
                beginAtZero: true
              }
            }]
          }
        }
      }
    ])
  },
  {
    title: 'Bezerros',
    color: 'color2',
    indexes: [
      <CattleInfoIndexData>{
        title: 'Bezerros',
        value: undefined,
        icon: 'icon-calf',
        color: 'color2'
      },
      <CattleInfoIndexData>{
        title: 'Taxa Natalidade',
        value: undefined,
        icon: 'icon-star',
        color: 'color3'
      },
      <CattleInfoIndexData>{
        title: 'Taxa desmame',
        value: undefined,
        icon: 'icon-thumbs-up',
        color: 'color1'
      },
      <CattleInfoIndexData>{
        title: 'Mortalidade pre-desmama',
        value: undefined,
        icon: 'icon-plus',
        color: 'color2'
      }
    ],
    charts: of([
      <CattleInfoChartData>{
        title: 'Evolução Bezerros',
        chartType: 'line',
        chartLabels: ['2010', '2011', '2012', '2013', '2014', '2015', '2016', '2017', '2018', '2019'],
        chartDataSets: [{ data: [120, 150, 160, 230, 230, 160, 175, 180, 150, 165 ] }],
        chartColors: [{backgroundColor:'#1A936F'}],
        chartOptions: {
          scales: {
            yAxes: [{
              ticks:{
                beginAtZero: true
              }
            }],
            xAxes: [{
               categoryPercentage: 1.0,
               barPercentage: 1.0
           }]
          }
        }
      },
      <CattleInfoChartData>{
        title: 'Mort. pre-Desmama X Raça',
        chartType: 'horizontalBar',
        chartLabels: ['AA', 'CR', 'NE', 'XXA', 'XX'],
        chartDataSets: [{ data: [0.4, 0.1, 0.06, 0.4, 0.33] }],
        chartOptions: {
          scales: {
            xAxes: [{
              ticks:{
                beginAtZero: true
              }
            }]
          }
        }
      }
    ])
  },
  {
    title: 'Inseminações',
    color: 'color3',
    indexes: [
      <CattleInfoIndexData>{
        title: 'Matrizes Inseminadas',
        value: undefined,
        icon: 'icon-tencent-weibo',
        color: 'color2'
      },
      <CattleInfoIndexData>{
        title: 'Taxa Serviço',
        value: undefined,
        icon: 'icon-settings',
        color: 'color3'
      },
      <CattleInfoIndexData>{
        title: 'Taxa Prenhez',
        value: undefined,
        icon: 'icon-calf',
        color: 'color1'
      },
      <CattleInfoIndexData>{
        title: 'Doses por Matriz',
        value: undefined,
        icon: 'icon-plus',
        color: 'color2'
      }
    ],
    charts: of([
      <CattleInfoChartData>{
        title: 'Inseminadas por Raça',
        chartType: 'bar',
        chartLabels: ['CR', 'NE', 'XXA', 'XX'],
        chartDataSets: [{ data: [62, 60, 10, 60] }],
        chartOptions: {
          scales: {
            yAxes: [{
              ticks:{
                beginAtZero: true
              }
            }]
          }
        }
      },
      <CattleInfoChartData>{
        title: 'Taxa de Prenhez por Raça',
        chartType: 'horizontalBar',
        chartLabels: ['CR', 'NE', 'XXA', 'XX'],
        chartDataSets: [{ data: [.8, 0.89, 0.6, .72] }],
      }
    ])
  }
]
