import { Component, OnInit, OnDestroy, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs'

import * as XLSX from 'xlsx';

import { FeaturedTableComponent } from 'src/app/shared/featured-table/featured-table.component'

import { LayoutService } from '../../core/services/layout.service'
import { BuyingsService } from '../buyings.service'
import { SellingsService } from '../sellings.service'

import { Transaction } from 'src/app/core/models/transaction.model'

import { transactionsToolbarButtons, transactionsColumns } from '../../core/config/transactions-lists-config'


@Component({
  selector: 'gadm-transactions',
  templateUrl: './transactions.component.html',
  styleUrls: ['./transactions.component.scss']
})
export class TransactionsComponent implements OnInit, OnDestroy {

  constructor(private buyings: BuyingsService,
              private sellings: SellingsService,
              private layoutService: LayoutService,
              private route: ActivatedRoute,
              private router: Router) { }


  list: any
  buttons: any
  columns: any

  urlSubscription: Subscription
  scrollSubscription: Subscription

  @ViewChild(FeaturedTableComponent, {static: false}) transactionList: FeaturedTableComponent


  ngOnInit() {
    this.urlSubscription = this.route.url.subscribe(url => {

      let curUrl = url.toString()

      //sets correct service based on url
      this.list = (curUrl === 'buyings' ? this.buyings : this.sellings)

      //initialize service and configure views
      !this.list.data ? this.list.init('-date', {limit: 20, reverse:false}) : undefined //
      this.buttons = transactionsToolbarButtons
      this.columns = transactionsColumns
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
    const type = this.list === this.sellings ? 'selling' : 'buying'
    this.router.navigate([`transactions/transaction-detail/${type}/new`])
  }

  navDetail(transaction: Transaction){
    const type = this.list === this.sellings ? 'selling' : 'buying'
    this.router.navigate([`transactions/transaction-detail/${type}/${transaction._id}`], { state: { list: this.list.name } })
  }

  logSelection(){
    console.log(this.transactionList.selection.selected)
  }

  log(e:any){
    console.log(e)
  }

  exportAsExcel(){
    console.log('excel')
    const ws: XLSX.WorkSheet=XLSX.utils.json_to_sheet (this.transactionList.selection.selected);
    const wb: XLSX.WorkBook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Transações');
    /* save to file */
    XLSX.writeFile(wb, 'Transações.xlsx');
  }

}
