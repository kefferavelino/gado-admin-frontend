import { Animal } from './animal.model'

export interface TransactionedAnimal{
  animal: Animal
  value: number
}

export interface Transaction{
  _id: string
  id?: string
  date: string
  counterpart?: string
  type: 'SELL'|'BUY'
  obs?: string
  transactionValue?: number
  totalValue?: number
  cattle: TransactionedAnimal[]
}
