import { Observable, BehaviorSubject } from 'rxjs'
import { ChartType, ChartDataSets, ChartOptions } from 'chart.js'
import { Label, Color } from 'ng2-charts';

export interface CattleInfoData {
  title: string
  color?: 'color0' | 'color1' | 'color2' | 'color3' | 'color4' | string
  metrics: CattleInfoIndexData[]
  charts: CattleInfoChartData[]
  activeMetric?: BehaviorSubject<CattleInfoIndexData>
}

export interface CattleInfoIndexData {
  title: string
  dataSource: string
  value?: Observable<number> | number
  icon: string
  date?: string
  summarizeBy?: string
  color?: 'color0' | 'color1' | 'color2' | 'color3' | 'color4' | string
  active?: boolean
}

export interface CattleInfoChartData {
  title: string
  chartType: ChartType
  dataSource: string
  dataSourceType: 'evolutionChart'|'summaryChart'
  date?: string
  summarizeBy?: string
  chartDataSets: Observable<ChartDataSets[]>
  chartLabels?: Observable<Label[]>
  chartOptions?: ChartOptions
  chartColors?: Color[]
  chartLegend?: boolean
}
