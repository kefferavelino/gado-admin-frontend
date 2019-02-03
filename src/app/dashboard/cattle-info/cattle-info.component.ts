import { Component, OnInit, Input } from '@angular/core';

import { Observable, Subscription } from 'rxjs'

import * as moment from 'moment';
import 'moment/locale/pt-br';

import { CattleService } from '../../core/services/cattle.service'

import { Animal } from '../../core/models/animal.model'
import { CattleInfoIndexData } from '../../core/models/cattle-info.model'


@Component({
  selector: 'gadm-cattle-info',
  templateUrl: './cattle-info.component.html',
  styleUrls: ['./cattle-info.component.scss']
})
export class CattleInfoComponent implements OnInit {

  //currentNow: string = '2018-01-12'
  @Input() cattleIndexes: CattleInfoIndexData[]


  constructor(private cattle: CattleService) { }

  ngOnInit() {

    let date:string = '2018-06-01'

    console.log(this.cattleIndexes)

    // this.cattle.cattle$(date).subscribe(cattle => {
    //   console.log('rebanho total: '+ cattle.length + ' OBSERVABLE')
    // })
    //
    // this.cattle.adultCattle$(date).subscribe(cattle =>{
    //   console.log('rebanho adulto: '+ cattle.length + ' OBSERVABLE')
    // })
    //
    // this.cattle.dams$(date).subscribe(cattle =>{
    //   console.log('matrizes: '+ cattle.length + ' OBSERVABLE')
    // })
    //
    // this.cattle.ableDams$(date, 2).subscribe(cattle =>{
    //   console.log('aptas: '+ cattle.length + ' OBSERVABLE')
    // })
    //
    // this.cattle.inseminations$(date).subscribe(mounts =>{
    //   console.log('inseminações: '+ mounts.length + ' OBSERVABLE')
    // })
    //
    // this.cattle.inseminationsEffective$(date).subscribe(mounts =>{
    //   console.log('inseminações efetivas: '+ mounts.length + ' OBSERVABLE')
    // })
    //
    // this.cattle.inseminatedCows$(date).subscribe(cattle =>{
    //   console.log('vacas inseminadas: '+ cattle.length + ' OBSERVABLE')
    // })
    //
    // this.cattle.births$(date).subscribe(births =>{
    //   console.log('nascimentos: '+ births.length + ' OBSERVABLE')
    // })
    //
    // this.cattle.deaths$(date).subscribe(deaths =>{
    //   console.log('mortes: '+ deaths.length + ' OBSERVABLE')
    // })
    //
    // this.cattle.deathsCalves$(date).subscribe(deaths =>{
    //   console.log('mortes bezerros: '+ deaths.length + ' OBSERVABLE')
    // })
    //
    // this.cattle.deathsAdults$(date).subscribe(deaths =>{
    //   console.log('mortes adultos: '+ deaths.length + ' OBSERVABLE')
    // })
    //
    // this.cattle.inseminationEffectivenessRate$(date).subscribe(rate =>{
    //   console.log('Taxa Aproveitamento: '+ rate + ' OBSERVABLE')
    // })
    //
    // this.cattle.pregnancyEffectivenessRate$(date).subscribe(rate =>{
    //   console.log('Taxa Prenhez: '+ rate + ' OBSERVABLE')
    // })
    //
    // this.cattle.serviceRate$(date).subscribe(rate =>{
    //   console.log('Taxa Serviço: '+ rate + ' OBSERVABLE')
    // })
    //
    // this.cattle.shotPerDam$(date).subscribe(rate =>{
    //   console.log('Doses por Vaca: '+ rate + ' OBSERVABLE')
    // })
    //
    // this.cattle.calvingRate$(date).subscribe(rate =>{
    //   console.log('Natalidade: '+ rate + ' OBSERVABLE')
    // })

  }



}
