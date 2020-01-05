import { Observable, BehaviorSubject } from 'rxjs'
import { ChartType, ChartDataSets, ChartOptions } from 'chart.js'
import { Label, Color } from 'ng2-charts';

export interface CattleInfoData {
  title: string
  color?: 'color0' | 'color1' | 'color2' | 'color3' | 'color4' | string
  metrics: CattleInfoMetricsData[]
  charts: Observable<CattleInfoChartData>[]
  activeMetric?: BehaviorSubject<CattleInfoMetricsData>
}

export interface CattleInfoMetricsData {
  title: string
  dataSource: string
  value?: Observable<number> | number
  icon: string
  date?: string
  summarizeBy?: string
  color?: 'color0' | 'color1' | 'color2' | 'color3' | 'color4' | string
  active?: boolean
  span?: string
}

export interface CattleInfoChartData {
  title: string
  chartType: ChartType
  dataSource: string
  dataSourceType: 'evolutionChart'|'summaryChart'| string
  date?: string
  summarizeBy?: string
  chartDataSets: ChartDataSets[]
  chartLabels?: Label[]
  chartOptions?: ChartOptions
  chartColors?: Color[]
  chartLegend?: boolean
}

export interface MarketInfoData {
  title: string
  unit: string
  dataSource: string
  source: string
  value?: Observable<string>
  icon: string
  trend?: Observable<string> | string
  color?: 'color0' | 'color1' | 'color2' | 'color3' | 'color4' | string
}
