export interface BasicAnimal {
  _id: string
  id: string
  handlingId: string
  name: string
  breed: string
  type: 'Sire'|'Cattle'
  sex: 'M'|'F'
}

export interface Animal extends BasicAnimal{
  active: boolean
  birth?: string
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
  property: string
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

export type AnyAnimal = Animal | ParentExternal | Dam | Sire
