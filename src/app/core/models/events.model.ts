import { BasicAnimal } from './animal.model'

export interface BasicEvent{
  _id: string
  id?: string
  date: string
}

export interface Birth extends BasicEvent{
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
  mountId?: string
  calf: {
    id: string
    handlingId: string
    name: string
    breed: string
  }
  weigth?: number
  obs?: string
}

export interface Mount extends BasicEvent{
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
  type: string
  confirmed?: boolean
  obs?: string
}

export interface Death extends BasicEvent{
  dead: {
    id: string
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
    handlingId: string
    name: string
    breed: string
  }
  weigth?: number
  obs?: string
}

export interface MedicalEvent extends BasicEvent{
  animalId: {
    id: string
    handlingId: string
    name: string
    breed: string
  }
  medicalEvent: string
  weigth?: number
  obs?: string
}
