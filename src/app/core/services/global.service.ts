import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class GlobalService {

  constructor() { }

  default = {
    breeder: 'Fazenda Diamante',
    brand: 'AA',
  }

  sexOptions = [
    {value: 'M'},
    {value: 'F'}
  ]

  breedOptions = [
    {value: 'NE', img: 'nelore.png'},
    {value: 'CR', img: 'holandes.png'},
    {value: 'HOL', img: 'holandes.png'},
    {value: 'XX', img: 'angus.png'},
    {value: 'LM/CR', img: 'angus.png'},
    {value: 'MM', img: 'nelore.png'},
    {value: 'LM', img: 'angus.png'},
    {value: 'RED', img: 'angus.png'},
    {value: 'LIM', img: 'angus.png'},
    {value: 'SIM', img: 'angus.png'},
    {value: 'CI', img: 'angus.png'},
    {value: 'OC', img: 'holandes.png'},
    {value: 'XXX', img: 'angus.png'},
    {value: 'CZ', img: 'angus.png'},
    {value: 'JERSEY', img: 'holandes.png'},
    {value: 'XXA', img: 'angus.png'},
    {value: 'AA', img: 'angus.png'},
    {value: 'RA', img: 'angus.png'}
  ]

  classOptions = [
    {value: 'RUF'},
    {value: 'TO'},
    {value: 'TOR'},
    {value: 'VPA'},
    {value: 'VSO'},
    {value: 'PSO'},
    {value: 'NA'},
    {value: 'GAR'},
    {value: 'BO'},
    {value: 'BA'},
  ]

  categoryOptions = [
    {value: 'BEZ'},
    {value: 'NOV'},
    {value: 'REP'}
  ]

  mountTypes = [
    {value: 'MN', display: 'Monta Natural'},
    {value: 'INS', display: 'Inseminação'}
  ]

  eventTypes = [
    {value: 'Calving', display: 'Nascimento', path: '/event/calving-detail/'},
    {value: 'calvingDam', display: 'Nascimento', path: '/event/calving-detail/'},
    {value: 'calvingSire', display: 'Nascimento', path: '/event/calving-detail/'},
    {value: 'Mount', display: 'Monta', path: '/event/mount-detail/'},
    {value: 'mountDam', display: 'Monta', path: '/event/mount-detail/'},
    {value: 'mountSire', display: 'Monta', path: '/event/mount-detail/'},
    {value: 'Weaning', display: 'Desmame', path: '/event/weaning-detail/'},
    {value: 'Death', display: 'Morte', path: '/event/death-detail/'},
    {value: 'Transaction', display: 'Transação', path: '/transactions/transaction-detail/'},
    {value: 'Initial', display: 'Inicial', path: '/'},
  ]

  pregnancyCheck = [
    {value: true, display: 'Prenha'},
    {value: false, display: 'Vazia'},
    {value: undefined, display: ''}
  ]

}
