import { Component, OnInit, OnDestroy, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs'
import { take } from 'rxjs/operators'

import * as XLSX from 'xlsx';

import { FeaturedTableComponent } from 'src/app/shared/featured-table/featured-table.component'

import { PaginatorService } from '../../core/services/paginator.service'
import { EventDetailService } from '../event-detail/event-detail.service'
import { CalvingsService } from '../calvings.service'
import { MountsService } from '../mounts.service'
import { WeaningsService } from '../weanings.service'
import { DeathsService } from '../deaths.service'
import { LayoutService } from '../../core/services/layout.service'
import { GlobalService } from 'src/app/core/services/global.service';
import { MessagingService } from 'src/app/core/services/messaging.service'


import { eventToolbarButtons, mountColumns, calvingColumns, weaningColumns, deathColumns } from '../../core/config/event-lists-config'

@Component({
  selector: 'gadm-event',
  templateUrl: './events.component.html',
  styleUrls: ['./events.component.scss']
})
export class EventsComponent implements OnInit, OnDestroy {

  constructor(private mounts: MountsService,
              private calvings: CalvingsService,
              private weanings: WeaningsService,
              private deaths: DeathsService,
              private eventDetailService: EventDetailService,
              protected global: GlobalService,
              private layoutService: LayoutService,
              private route: ActivatedRoute,
              private router: Router,
              private message: MessagingService,) { }

  list: PaginatorService
  buttons: any[] = eventToolbarButtons
  columns: any
  selection: any[] = []
  curList: string

  urlSubscription: Subscription
  scrollSubscription: Subscription
  messageSubscription: Subscription

 @ViewChild(FeaturedTableComponent, {static: false}) eventList: FeaturedTableComponent

  ngOnInit() {
    this.urlSubscription = this.route.url.subscribe(url => {
      let curUrl = url.toString()

      if(curUrl == 'mounts') {
        this.mounts.init('date', {limit: 20, direction: 'desc'})
        //else this.mounts.reset('date', {limit: 20, direction: 'desc'})
        this.list = this.mounts
        this.curList = 'mounts'
        this.columns = mountColumns
      }

      else if (curUrl == 'calvings') {
        this.calvings.init('date calf.handlingId', {limit: 20, direction: 'desc'})
        //else this.calvings.reset('date', {limit: 20, direction: 'desc'})
        this.list = this.calvings
        this.curList = 'calvings'
        this.columns = calvingColumns
      }

      else if (curUrl == 'weanings') {
        this.weanings.init('date', {limit: 20, direction: 'desc'})
        //else this.weanings.reset('date', {limit: 20, direction: 'desc'})
        this.list = this.weanings
        this.curList = 'weanings'
        this.columns = weaningColumns
      }

      else if (curUrl == 'deaths') {
        this.deaths.init('date', {limit: 20, direction: 'desc'})
        //else this.deaths.reset('date', {limit: 20, direction: 'desc'})
        this.list = this.deaths
        this.curList = 'deaths'
        this.columns = deathColumns
      }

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
    if(this.list === this.calvings) this.router.navigate(['events/calving-detail/' + event._id], { state: { list: this.list.name } })
    if(this.list === this.mounts) this.router.navigate(['events/mount-detail/' + event._id], { state: { list: this.list.name } })
    if(this.list === this.weanings) this.router.navigate(['events/weaning-detail/' + event._id], { state: { list: this.list.name } })
    if(this.list === this.deaths) this.router.navigate(['events/death-detail/' + event._id], { state: { list: this.list.name } })
  }

  logSelection(){
    console.log(this.eventList.selection.selected)
  }

  log(e: any){
    console.log(e)
  }

  new(){
    if(this.list === this.calvings) this.router.navigate(['events/calving-detail/new'])
    if(this.list === this.mounts) this.router.navigate(['events/mount-detail/new'])
    if(this.list === this.weanings) this.router.navigate(['events/weaning-detail/new'])
    if(this.list === this.deaths) this.router.navigate(['events/death-detail/new'])
  }

  addMultiple(){
    if(this.list === this.calvings) this.router.navigate(['events/add-multiple/calvings'])
    if(this.list === this.mounts) this.router.navigate(['events/add-multiple/mounts'])
    if(this.list === this.weanings) this.router.navigate(['events/add-multiple/weanings'])
    if(this.list === this.deaths) this.router.navigate(['events/add-multiple/deaths'])
  }

  deleteMultiple(): void {
    console.log('TODO')
    this.selection = this.eventList.selection.selected
    this.messageSubscription = this.message.confirmation('Deseja realmente apagar o registro? Não da pra desfazer a cagada depois, hein!', 'Confirmação')
    .pipe(take(1))
    .subscribe(confirm => {
        if(confirm){
          this.selection.forEach(event => {
            this.eventDetailService.deleteEvent(this.curList, event).pipe(take(1)).subscribe(
              (res: any) => {this.message.success(`Evento do dia ${event.date} apagado com sucesso`, 'Boa doutor!')},
              (err: any) => {this.message.error(`Erro: ${err.error?.message}`,'Deu cagada')}

            )
          })
        }
      this.ngOnInit()
    })
  }

  exportAsExcel(){
    console.log('excel')
    const ws: XLSX.WorkSheet=XLSX.utils.json_to_sheet (this.eventList.selection.selected);
    const wb: XLSX.WorkBook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Gado');
    /* save to file */
    XLSX.writeFile(wb, 'Gado.xlsx');
  }


}
