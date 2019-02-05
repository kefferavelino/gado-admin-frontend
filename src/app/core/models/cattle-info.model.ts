import { Observable } from 'rxjs'

export interface CattleInfoData {
  title: string
  color?: 'color0' | 'color1' | 'color2' | 'color3' | 'color4'
  indexes: Observable<CattleInfoIndexData[]>
  charts: CattleInfoChartData[]
}

export interface CattleInfoIndexData {
  title: string
  value: Observable<number> | number
  icon: string
  color: 'color0' | 'color1' | 'color2' | 'color3' | 'color4'
}

export interface CattleInfoChartData {

}
