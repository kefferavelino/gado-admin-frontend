import { BasicEvent } from '../../core/models/events.model'

export interface BasicAnimal {
  id: string
  handlingId: string
  name: string
  breed: string
  sex: 'M'|'F'
}

export interface Animal extends BasicAnimal{
  active: boolean
  birth?: {
    id: string
    date: string
  }
  age?: number
  color?: string
  breeder?: string
  brand?: string
  category?: string
  class?: string
  lot?: string
  dam?: {
    id: string
    handlingId: string
    name: string
    breed: string
  }
  sire?: {
    id: string
    handlingId: string
    name: string
    breed: string
  }
  entry?: {
    id: string
    date: string
    type: 'N'|'C'|'I'
  }
  exit?:  {
    id: string
    date: string
    type: 'P'|'V'
  }
  weigthHistory: {
    date: string
    weigth: number
  }[]
  weaning?: string
  sisbov?:{
    id: string
    date: string
  }
  firstMount?: string
  obs?: string
  firstBirth?:string
  countBirth?:number
  calvingInterval?:number
}

export interface Dam extends Animal {
  firstBirth?:string
  countBirth?:number
  calvingInterval?:number
}


export interface ParentExternal extends BasicAnimal{
  birth?: string
  breeder?: string
  source?: string
  breed: string
  obs?: string
}

export interface Sire extends ParentExternal{

}
