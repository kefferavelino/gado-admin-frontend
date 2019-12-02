import { Observable } from 'rxjs'
import { ChartType, ChartDataSets, ChartOptions } from 'chart.js'
import { Label, Color } from 'ng2-charts';

export interface CattleInfoData {
  title: string
  color?: 'color0' | 'color1' | 'color2' | 'color3' | 'color4'
  indexes: Observable<CattleInfoIndexData[]>|CattleInfoIndexData[]
  charts: Observable<CattleInfoChartData[]>|CattleInfoChartData[]
}

export interface CattleInfoIndexData {
  title: string
  value: Observable<number> | number
  icon: string
  color: 'color0' | 'color1' | 'color2' | 'color3' | 'color4'
}

export interface CattleInfoChartData {
  title: string
  chartType: ChartType
  chartDataSets: ChartDataSets[]
  chartLabels?: Label[]
  chartOptions?: ChartOptions
  chartColors?: Color[]
  chartLegend?: boolean
}
