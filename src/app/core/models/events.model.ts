import { BasicAnimal } from '../../core/models/animal.model'

export interface BasicEvent{
  id: string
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
  animalId: {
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
  animalId: {
    id: string
    handlingId: string
    name: string
    breed: string
  }
  weigth?: number
  obs?: string
}

export interface MedicalHandling extends BasicEvent{
  animalId: {
    id: string
    handlingId: string
    name: string
    breed: string
  }
  medicalHandling: string
  weigth?: number
  obs?: string
}
