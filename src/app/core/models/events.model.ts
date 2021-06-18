export interface BasicEvent{
  _id: string
  id?: string
  date: string
  event?: string
  property: string
}

export interface Calving extends BasicEvent{
  dam?: {
    id: string
    _id: string
    handlingId: string
    name: string
    breed: string
  }
  sire?: {
    id: string
    _id: string
    handlingId: string
    name: string
    breed: string
  }
  mount?: Mount
  calf: {
    id: string
    _id: string
    handlingId: string
    name: string
    breed: string
    sex: 'M'|'F'
  }
  weigth?: number
  obs?: string
}

export interface Mount extends BasicEvent{
  dam?: {
    id: string
    _id: string
    handlingId: string
    name: string
    breed: string
  }
  sire?: {
    id: string
    _id: string
    handlingId: string
    name: string
    breed: string
  }
  calving: Calving
  type: string
  confirmed?: boolean
  obs?: string
}

export interface Death extends BasicEvent{
  dead: {
    id: string
    _id: string
    handlingId: string
    name: string
    breed: string
  }
  age: number
  cause: string
  obs?: string
}

export interface Vaccination extends BasicEvent{
  animal: {
    id: string
    _id: string
    handlingId: string
    name: string
    breed: string
  }
  vaccine: string
  weigth?: number
  obs?: string
}

export interface Weaning extends BasicEvent{
  calf: {
    id: string
    _id: string
    handlingId: string
    name: string
    breed: string
  }
  weigth?: number
  obs?: string
}

export interface MedicalEvent extends BasicEvent{
  animal: {
    id: string
    _id: string
    handlingId: string
    name: string
    breed: string
  }
  medicalEvent: string
  weigth?: number
  obs?: string
}

export type AnyEvent = Calving | Mount | Death | Weaning | Vaccination | MedicalEvent
