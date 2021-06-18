import { Component, OnInit, OnDestroy, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs'
import { take } from 'rxjs/operators'


import * as XLSX from 'xlsx';

import { FeaturedTableComponent } from 'src/app/shared/featured-table/featured-table.component'
import { ModalComponent } from 'src/app/shared/modal/modal.component'

import { LayoutService } from '../../core/services/layout.service'
import { CattleService } from '../cattle.service'
import { MessagingService } from 'src/app/core/services/messaging.service'

import { Animal, Sire } from 'src/app/core/models/animal.model'

import { columns, toolbarButtons, listParams } from '../../core/config/lists-config'


@Component({
  selector: 'gadm-cattle',
  templateUrl: './cattle.component.html',
  styleUrls: ['./cattle.component.scss']
})
export class CattleComponent implements OnInit, OnDestroy {

  constructor(private cattle: CattleService,
              private layoutService: LayoutService,
              private route: ActivatedRoute,
              private router: Router,
              private message: MessagingService,
            ) { }

  list: any
  curList: string
  animalList: 'cattle'|'sires'
  buttons: any
  columns: any
  selection: any[] = []

  urlSubscription: Subscription
  scrollSubscription: Subscription
  messageSubscription: Subscription
  deleteSubscription: Subscription



  @ViewChild(FeaturedTableComponent, {static: false}) cattleList: FeaturedTableComponent
  @ViewChild('multiEditModal', {static: false}) multiEditModal: ModalComponent
  @ViewChild('newModal', {static: false}) newModal: ModalComponent

  ngOnInit() {

    this.urlSubscription = this.route.url.subscribe(url => {
      this.curList = url.toString()
      this.list = this.cattle
      this.list.init(listParams[this.curList].dbList, listParams[this.curList].sortBy, listParams[this.curList].opts)
      this.animalList = listParams[this.curList].dbList
      this.buttons = toolbarButtons[this.animalList]
      this.columns = columns[this.animalList]
    })

    this.scrollSubscription = this.layoutService.scroll.subscribe((e: string) => {
      if(e == 'bottom') {
        this.cattle.more(10)
      }
    })
  }

  ngOnDestroy(){
    this.scrollSubscription?.unsubscribe()
    this.urlSubscription?.unsubscribe()
    this.messageSubscription?.unsubscribe()
    this.deleteSubscription?.unsubscribe()
  }

  callFByName(functionName: string){
    this[functionName]()
  }

  new(){
    if(this.curList === "sires") {
      this.cattle.initialData = {sex: 'M', type:'Sire', name:'Novo', breed: 'NE'};
      this.router.navigate(['cattle/sire-detail/new'])
    }
    else {
      this.newModal.show()
    }
  }

  editMultiple(){
    this.selection = this.cattleList.selection.selected
    this.multiEditModal.show()
  }

  deleteMultiple(): void {
    this.selection = this.cattleList.selection.selected
    this.messageSubscription = this.message.confirmation('Deseja realmente apagar o registro? Não da pra desfazer a cagada depois, hein!', 'Confirmação')
    .pipe(take(1))
    .subscribe(confirm => {
      if(confirm === true){
        this.cattle.deleteMultipleCattle(this.animalList, this.selection).forEach(
          (animal$, i) => {
            animal$.pipe(take(1)).subscribe({
              next: () => {this.message.success(`${this.selection[i].name} apagado com sucesso`, 'Boa!')},
              error: (err: any) => {this.message.error(`Erro: ${err.error?.message}`,'Deu cagada')}
            })
          }
        )
      }
    })
    this.ngOnInit()
  }

  log(e:any){
    console.log(e)
  }

  navDetail(animal: Animal|Sire){
    this.router.navigate([listParams[this.curList].navDetailPath + animal._id], { state: { list: this.curList } })
  }

  exportAsExcel(){
    const ws: XLSX.WorkSheet=XLSX.utils.json_to_sheet (this.cattleList.selection.selected);
    const wb: XLSX.WorkBook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Gado');
    /* save to file */
    XLSX.writeFile(wb, 'Gado.xlsx');
  }

}
