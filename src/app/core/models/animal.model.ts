export interface Animal {
  id: string
  handlingId: string
  birth?: string
  birthId?: string
  age?: string
  breed?: string
  category?: string
  class?: string
  sex: string
  lot?: string
  name?: string
  dam?: string
  sire?: string
  obs?: string
  active: boolean
  in?: string
  inType?: string
  inId?: string
  out?: string
  outType?: string
  outId?: string
  weaning?: string
  firstMount?: string
  firstBirth?:string
  countBirth?:number
  calvingInterval?:number
}

export interface Sire {
  id: string
  breederId?: string
  name: string
  birth?: string
  breeder?: string
  source?: string
  breed: string
  obs: string
}
