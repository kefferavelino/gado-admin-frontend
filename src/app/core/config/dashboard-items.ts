import { of } from 'rxjs'
import { CattleInfoData, CattleInfoIndexData, CattleInfoChartData } from '../../core/models/cattle-info.model'

export const chartTypes = {
  evolutionChart: {
    chartType: 'line',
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
  summaryChart: {
    chartType: 'bar',
    chartOptions: {
      scales: {
        yAxes: [{
          ticks:{
            beginAtZero: true
          }
        }]
      }
    }
  }
}

export const dashboardItems: CattleInfoData[] = [
  {
    title: 'Plantel',
    color: 'color0',
    indexes: [
      <CattleInfoIndexData>{
        title: 'Rebanho Total',
        dataSource: 'cattle-count',
        value: undefined,
        icon: 'icon-cattle',
        color: 'color2'
      },
      <CattleInfoIndexData>{
        title: 'Rebanho Adulto',
        dataSource: 'adults-count',
        value: undefined,
        icon: 'icon-cattle',
        color: 'color3'
      },
      <CattleInfoIndexData>{
        title: 'Matrizes',
        dataSource: 'dams-count',
        value: undefined,
        icon: 'icon-venus',
        color: 'color1'
      },
      <CattleInfoIndexData>{
        title: 'Mortalidade',
        dataSource: 'mortality',
        value: undefined,
        icon: 'icon-plus',
        color: 'color2'
      }
    ],
    charts: [
      <CattleInfoChartData>{
        title: 'Evolução do Rebanho',
        dataSource: 'cattle-count-evolution',
        dataSourceType: 'evolutionChart'
      },
      <CattleInfoChartData>{
        title: 'Rebanho por Raças',
        dataSource: 'cattle-count-summary',
        dataSourceType: 'summaryChart'
      }
    ]
  },
  {
    title: 'Matrizes',
    color: 'color1',
    indexes: [
      <CattleInfoIndexData>{
        title: 'Int. entre Partos',
        dataSource: 'calving-interval',
        value: undefined,
        icon: 'icon-code',
        color: 'color2'
      },
      <CattleInfoIndexData>{
        title: 'Idade 1 Parto',
        dataSource: 'first-calving',
        value: undefined,
        icon: 'icon-tencent-weibo',
        color: 'color3'
      },
      <CattleInfoIndexData>{
        title: 'Taxa Prenhez',
        dataSource: 'pregnancy-rate',
        value: undefined,
        icon: 'icon-venus-mars',
        color: 'color1'
      },
      <CattleInfoIndexData>{
        title: 'Mort. Intrauterina',
        dataSource: 'abort-rate',
        value: undefined,
        icon: 'icon-plus',
        color: 'color2'
      }
    ],
    charts: [
      <CattleInfoChartData>{
        title: 'Evolução Matrizes',
        dataSource: 'dams-count-evolution',
        dataSourceType: 'evolutionChart'
      },
      <CattleInfoChartData>{
        title: 'Matrizes por Raças',
        dataSource: 'dams-count-summary',
        dataSourceType: 'summaryChart'
      }
    ]
  },
  {
    title: 'Bezerros',
    color: 'color2',
    indexes: [
      <CattleInfoIndexData>{
        title: 'Bezerros',
        dataSource: 'calves-count',
        value: undefined,
        icon: 'icon-calf',
        color: 'color2'
      },
      <CattleInfoIndexData>{
        title: 'Taxa Natalidade',
        dataSource: 'birth-rate',
        value: undefined,
        icon: 'icon-star',
        color: 'color3'
      },
      <CattleInfoIndexData>{
        title: 'Taxa desmame',
        dataSource: 'weaning-rate',
        value: undefined,
        icon: 'icon-thumbs-up',
        color: 'color1'
      },
      <CattleInfoIndexData>{
        title: 'Mortalidade pre-desmama',
        dataSource: 'calf-mortality',
        value: undefined,
        icon: 'icon-plus',
        color: 'color2'
      }
    ],
    charts: [
      <CattleInfoChartData>{
        title: 'Evolução Bezerros',
        dataSource: 'calves-count-evolution',
        dataSourceType: 'evolutionChart'
      },
      <CattleInfoChartData>{
        title: 'Bezerros por Raças',
        dataSource: 'calves-count-summary',
        dataSourceType: 'summaryChart'
      }
    ]
  },
  {
    title: 'Inseminações',
    color: 'color3',
    indexes: [
      <CattleInfoIndexData>{
        title: 'Matrizes Inseminadas',
        dataSource: 'dams-ins',
        value: undefined,
        icon: 'icon-tencent-weibo',
        color: 'color2'
      },
      <CattleInfoIndexData>{
        title: 'Nascimentos',
        dataSource: 'calvings',
        value: undefined,
        icon: 'icon-calf',
        color: 'color1'
      },
      <CattleInfoIndexData>{
        title: 'Taxa Serviço',
        dataSource: 'service-rate',
        value: undefined,
        icon: 'icon-settings',
        color: 'color3'
      },
      <CattleInfoIndexData>{
        title: 'Doses por Matriz',
        dataSource: 'ins-per-dam',
        value: undefined,
        icon: 'icon-plus',
        color: 'color2'
      }
    ],
    charts: [
      <CattleInfoChartData>{
        title: 'Matrizes Inseminadas',
        dataSource: 'dams-ins-evolution',
        dataSourceType: 'evolutionChart'
      },
      <CattleInfoChartData>{
        title: 'Inseminadas por Raças',
        dataSource: 'dams-ins-summary',
        dataSourceType: 'summaryChart'
      }
    ]
  }
]
