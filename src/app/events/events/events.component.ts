import { Component, OnInit, OnDestroy, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs'
import { take } from 'rxjs/operators'

import * as XLSX from 'xlsx';

import { FeaturedTableComponent } from 'src/app/shared/featured-table/featured-table.component'

import { PaginatorService } from '../../core/services/paginator.service'
import { EventsService } from '../events.service'
import { LayoutService } from '../../core/services/layout.service'
import { GlobalService } from 'src/app/core/services/global.service';
import { MessagingService } from 'src/app/core/services/messaging.service'


import { columns, toolbarButtons, listParams } from '../../core/config/lists-config'

@Component({
  selector: 'gadm-event',
  templateUrl: './events.component.html',
  styleUrls: ['./events.component.scss']
})
export class EventsComponent implements OnInit, OnDestroy {

  constructor(private events: EventsService,
              protected global: GlobalService,
              private layoutService: LayoutService,
              private route: ActivatedRoute,
              private router: Router,
              private message: MessagingService,) { }

  list: PaginatorService
  buttons: any[]
  columns: any
  selection: any[] = []
  curList: string

  urlSubscription: Subscription
  scrollSubscription: Subscription
  messageSubscription: Subscription

 @ViewChild(FeaturedTableComponent, {static: false}) eventList: FeaturedTableComponent

  ngOnInit() {
    this.urlSubscription = this.route.url.subscribe(url => {
      this.curList = url.toString()
      this.list = this.events
      this.list.init(listParams[this.curList].dbList, listParams[this.curList].sortBy, listParams[this.curList].opts)
      this.buttons = toolbarButtons['events']
      this.columns = columns[this.curList]
    })

    this.scrollSubscription = this.layoutService.scroll.subscribe(e => {
      if(e == 'bottom') this.list.more(10)
    })
  }

  ngOnDestroy(){
    this.scrollSubscription?.unsubscribe()
    this.urlSubscription?.unsubscribe()
    this.messageSubscription?.unsubscribe()
  }

  callFByName(functionName: string){
    this[functionName]()
  }

  navDetail(event: any){
    this.router.navigate([listParams[this.curList].navDetailPath + event._id], { state: { list: this.curList } })
  }

  logSelection(){
    console.log(this.eventList.selection.selected)
  }

  log(e: any){
    console.log(e)
  }

  new(){
    this.router.navigate([`${listParams[this.curList].navDetailPath}new`])
  }

  addMultiple(){
    this.router.navigate([`events/add-multiple/${this.curList}`])
  }

  deleteMultiple(): void {
    console.log('TODO')
    this.selection = this.eventList.selection.selected
    this.messageSubscription = this.message.confirmation('Deseja realmente apagar o registro? Não da pra desfazer a cagada depois, hein!', 'Confirmação')
    .pipe(take(1))
    .subscribe(confirm => {
        if(confirm){
          this.selection.forEach(event => {
            this.events.deleteEvent(this.curList, event).pipe(take(1)).subscribe({
              next: () => {this.message.success(`Evento do dia ${event.date} apagado com sucesso`, 'Boa doutor!')},
              error: (err: any) => {this.message.error(`Erro: ${err.error?.message}`,'Deu cagada')}

            })
          })
        }
      this.ngOnInit()
    })
  }

  exportAsExcel(){
    const ws: XLSX.WorkSheet=XLSX.utils.json_to_sheet (this.eventList.selection.selected);
    const wb: XLSX.WorkBook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Eventos');
    /* save to file */
    XLSX.writeFile(wb, 'Eventos.xlsx');
  }


}
