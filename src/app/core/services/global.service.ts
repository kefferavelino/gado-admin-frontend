import { Injectable } from '@angular/core';
import { FarmService } from 'src/app/core/services/farm.service';

@Injectable({
  providedIn: 'root'
})
export class GlobalService {

  constructor(private farmService: FarmService) { }

  get default() {
    const af = this.farmService.activeFarm;
    return {
      brand: af?.brand ?? '',
      breeder: af?.name ?? '',
      property: af?.uid ?? ''
    }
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
    {value: 'Calving', display: 'Nascimento', path: '/events/calving-detail/', icon: 'calf'},
    {value: 'calvingSelf', display: 'Nascimento', path: '/events/calving-detail/', icon: 'login'},
    {value: 'calvingDam', display: 'Parto', path: '/events/calving-detail/', icon: 'calf'},
    {value: 'calvingSire', display: 'Parto', path: '/events/calving-detail/', icon: 'calf'},
    {value: 'Mount', display: 'Monta', path: '/events/mount-detail/', icon: 'venus-mars'},
    {value: 'mountDam', display: 'Monta', path: '/events/mount-detail/', icon: 'venus-mars'},
    {value: 'mountSire', display: 'Monta', path: '/events/mount-detail/', icon: 'venus-mars'},
    {value: 'Weaning', display: 'Desmame', path: '/events/weaning-detail/', icon: 'call_split'},
    {value: 'weaningSelf', display: 'Desmame', path: '/events/weaning-detail/', icon: 'call_split'},
    {value: 'Death', display: 'Morte', path: '/events/death-detail/', icon: 'plus'},
    {value: 'deathSelf', display: 'Morte', path: '/events/death-detail/', icon: 'log-out'},
    {value: 'Transaction', display: 'Transação', path: '/transactions/transaction-detail/selling/',icon: 'dolar'},
    {value: 'buySelf', display: 'Compra', path: '/transactions/transaction-detail/buying/', icon: 'login'},
    {value: 'sellSelf', display: 'Venda', path: '/transactions/transaction-detail/selling/', icon: 'log-out'},
    {value: 'Initial', display: 'Inicial', path: '/'},
  ]

  pregnancyCheck = [
    {value: true, display: 'Prenha'},
    {value: false, display: 'Vazia'},
    {value: undefined, display: ''}
  ]

}
