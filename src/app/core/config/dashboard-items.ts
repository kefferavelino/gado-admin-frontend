import { CattleInfoData, CattleInfoChartData } from '../../core/models/cattle-info.model'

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

export const metrics = {
  cattleCount: {
    title: 'Rebanho Total',
    dataSource: 'cattle-count',
    icon: 'icon-cattle',
  },
  adultsCount: {
    title: 'Rebanho Adulto',
    dataSource: 'adults-count',
    icon: 'icon-cattle',
  },
  damsCount: {
    title: 'Matrizes',
    dataSource: 'dams-count',
    icon: 'icon-venus',
  },
  calvesCount: {
    title: 'Bezerros',
    dataSource: 'calves-count',
    icon: 'icon-calf',
  },
  mortality: {
    title: 'Mortalidade',
    dataSource: 'mortality',
    icon: 'icon-plus',
  },
  calfMortality: {
    title: 'Mortalidade pre-desmama',
    dataSource: 'calf-mortality',
    icon: 'icon-plus',
  },
  calvingInterval: {
    title: 'Int. entre Partos',
    dataSource: 'calving-interval',
    icon: 'icon-code',
  },
  firstCalving: {
    title: 'Idade 1 Parto',
    dataSource: 'first-calving',
    icon: 'icon-tencent-weibo',
  },
  pregnancyRate : {
    title: 'Taxa Prenhez',
    dataSource: 'pregnancy-rate',
    icon: 'icon-venus-mars',
  },
  abortRate: {
    title: 'Mort. Intrauterina',
    dataSource: 'abort-rate',
    icon: 'icon-plus',
  },
  birthRate: {
    title: 'Taxa Natalidade',
    dataSource: 'birth-rate',
    icon: 'icon-star',
  },
  weaningRate: {
    title: 'Taxa desmame',
    dataSource: 'weaning-rate',
    icon: 'icon-thumbs-up',
  },
  damsIns: {
    title: 'Matrizes Inseminadas',
    dataSource: 'dams-ins',
    icon: 'icon-tencent-weibo',
  },
  calvings: {
    title: 'Nascimentos',
    dataSource: 'calvings',
    icon: 'icon-calf',
  },
  serviceRate: {
    title: 'Taxa Serviço',
    dataSource: 'service-rate',
    icon: 'icon-settings',
  },
  insPerDam: {
    title: 'Doses por Matriz',
    dataSource: 'ins-per-dam',
    icon: 'icon-plus',
  }
}

export const dashboardItems: CattleInfoData[] = [
  {
    title: 'Plantel',
    color: 'color0',
    metrics: [
      metrics['cattleCount'],
      metrics['damsCount'],
      metrics['adultsCount'],
      metrics['mortality'],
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
    metrics: [
      metrics['calvingInterval'],
      metrics['firstCalving'],
      metrics['pregnancyRate'],
      metrics['abortRate'],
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
    metrics: [
      metrics['calvesCount'],
      metrics['birthRate'],
      metrics['weaningRate'],
      metrics['calfMortality'],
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
    metrics: [
      metrics['damsIns'],
      metrics['calvings'],
      metrics['serviceRate'],
      metrics['insPerDam'],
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
