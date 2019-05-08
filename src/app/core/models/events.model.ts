import { Animal, Sire } from '../../core/models/animal.model'


export interface Birth{
  id: string
  damId: string
  dam?: string
  sireId: string
  sire?: string
  date: string
  mountId: string
  bornId: string
  obs?: string
}

export interface Mount{
  id: string
  damId: string
  dam?: string
  sireId: string
  sire?: string
  date: string
  type: string
  confirmed?: boolean
  obs?: string
}

export interface Death{
  id: string
  animalId: string
  date: string
  cause: string
  obs?: string
}

export interface Event{
  id: string
  date: string
  type: string
}
