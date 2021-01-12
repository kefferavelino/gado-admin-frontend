import { Component, OnInit, OnDestroy, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs'

import * as XLSX from 'xlsx';

import { FeaturedTableComponent } from 'src/app/shared/featured-table/featured-table.component'
import { ModalComponent } from 'src/app/shared/modal/modal.component'

import { PaginatorService } from '../../core/services/paginator.service'
import { LayoutService } from '../../core/services/layout.service'
import { SiresService } from '../sires.service'
import { CattleService } from '../cattle.service'
import { CattleActiveService } from '../cattle-active.service'
import { AnimalDetailService } from '../animal-detail/animal-detail.service'

import { Animal, Sire } from 'src/app/core/models/animal.model'

import { cattleToolbarButtons, siresToolbarButtons, cattleColumns, siresColumns } from '../../core/config/cattle-lists-config'


@Component({
  selector: 'gadm-cattle',
  templateUrl: './cattle.component.html',
  styleUrls: ['./cattle.component.scss']
})
export class CattleComponent implements OnInit, OnDestroy {

  constructor(private cattle: CattleService,
              private cattleActive: CattleActiveService,
              private sires: SiresService,
              private layoutService: LayoutService,
              private route: ActivatedRoute,
              private router: Router,
              private animalDetail: AnimalDetailService,
            ) { }

  list: PaginatorService
  buttons: any
  columns: any
  selection: any[] = []

  urlSubscription: Subscription
  scrollSubscription: Subscription


  @ViewChild(FeaturedTableComponent, {static: false}) cattleList: FeaturedTableComponent
  @ViewChild('multiEditModal', {static: false}) multiEditModal: ModalComponent
  @ViewChild('newModal', {static: false}) newModal: ModalComponent

  ngOnInit() {

    this.urlSubscription = this.route.url.subscribe(url => {

      let curUrl = url.toString()

      if(curUrl == 'active') {
        if(!this.cattleActive.data) this.cattleActive.init('birth', {limit: 20, reverse: false})
        //else this.cattleActive.reset('birth', {limit: 20, reverse: false})
        this.buttons = cattleToolbarButtons
        this.list = this.cattleActive
        this.columns = cattleColumns
      }

      else if (curUrl == 'inactive') {
        if(!this.cattle.data) this.cattle.init('birth', {limit: 20, reverse: false})
        //else this.cattle.reset('birth', {limit: 20, reverse: false})
        this.buttons = cattleToolbarButtons
        this.list = this.cattle
        this.columns = cattleColumns
      }

      else {
        if(!this.sires.data) this.sires.init('-birth', {limit: 20, direction: 'asc'})
        //else this.sires.reset('-id', {limit: 20, direction: 'asc'})
        this.buttons = siresToolbarButtons
        this.list = this.sires
        this.columns = siresColumns
      }
    })

    this.scrollSubscription = this.layoutService.scroll.subscribe((e: string) => {
      if(e == 'bottom') {
        this.list.more(10)
      }
    })

  }

  ngOnDestroy(){
    if(this.scrollSubscription){this.scrollSubscription.unsubscribe()}
    if(this.urlSubscription) this.urlSubscription.unsubscribe()
  }

  callFByName(functionName: string){
    this[functionName]()
  }

  new(){
    if(this.list === this.sires) {
      this.animalDetail.initialData = {sex: 'M', type:'Sire', name:'Novo', breed: 'NE'};
      this.router.navigate(['cattle/sire-detail/new'])
    }
    else {
      this.newModal.show()
      //this.animalDetail.initialData = {type:'Cattle', name:'Novo', breed: 'NE'};
      //this.router.navigate(['cattle/animal-detail/new'])
    }
  }

  logSelection(){
    this.selection = this.cattleList.selection.selected
    this.multiEditModal.show()
  }

  log(e:any){
    console.log(e)
  }

  navDetail(animal: Animal|Sire){
    if(this.list === this.sires) this.router.navigate(['cattle/sire-detail/' + animal._id], { state: { list: this.list.name } })
    else this.router.navigate(['cattle/animal-detail/' + animal._id], { state: { list: this.list.name } })
  }

  exportAsExcel(){
    console.log('excel')
    const ws: XLSX.WorkSheet=XLSX.utils.json_to_sheet (this.cattleList.selection.selected);
    const wb: XLSX.WorkBook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Gado');
    /* save to file */
    XLSX.writeFile(wb, 'Gado.xlsx');
  }

}
