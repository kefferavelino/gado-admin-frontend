export interface CattleInfoData {
  title: string
  indexes: CattleInfoIndexData[]
  charts: CattleInfoChartData[]
}

export interface CattleInfoIndexData {
  title: string
  value: number
  icon: string
  color: 'color0' | 'color1' | 'color2' | 'color3'
}

export interface CattleInfoChartData {

}
