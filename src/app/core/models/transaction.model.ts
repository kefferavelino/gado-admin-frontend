import { BasicAnimal } from './animal.model'

export interface Transaction{
  _id: string
  id?: string
  date: string
  counterpart?: string
  type: 'SELL'|'BUY'
  obs?: string
  transactionValue?: number
  totalValue?: number
  cattle: {
    animalId: string
    value: number
  }[]
}
