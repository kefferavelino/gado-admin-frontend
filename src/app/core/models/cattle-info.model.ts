import { Observable } from 'rxjs'
import { ChartType, ChartDataSets } from 'chart.js'
import { Label } from 'ng2-charts';

export interface CattleInfoData {
  title: string
  color?: 'color0' | 'color1' | 'color2' | 'color3' | 'color4'
  indexes: Observable<CattleInfoIndexData[]>
  charts: Observable<CattleInfoChartData[]>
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
  chartLabels: Label[]
  chartDataSets: ChartDataSets[] 
}
