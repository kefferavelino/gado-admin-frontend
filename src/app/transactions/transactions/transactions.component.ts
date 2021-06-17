import { Component, OnInit, OnDestroy, ViewChild } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs'

import * as XLSX from 'xlsx';

import { FeaturedTableComponent } from 'src/app/shared/featured-table/featured-table.component'

import { LayoutService } from '../../core/services/layout.service'
import { TransactionsService } from '../transactions.service'

import { Transaction } from 'src/app/core/models/transaction.model'

import { transactionsToolbarButtons, transactionsColumns } from '../../core/config/transactions-lists-config'


@Component({
  selector: 'gadm-transactions',
  templateUrl: './transactions.component.html',
  styleUrls: ['./transactions.component.scss']
})
export class TransactionsComponent implements OnInit, OnDestroy {

  constructor(private transactions: TransactionsService,
              private layoutService: LayoutService,
              private route: ActivatedRoute,
              private router: Router) { }


  list: any
  curList: string
  currentType: string
  buttons: any
  columns: any

  urlSubscription: Subscription
  scrollSubscription: Subscription

  @ViewChild(FeaturedTableComponent, {static: false}) transactionList: FeaturedTableComponent


  ngOnInit() {
    this.urlSubscription = this.route.url.subscribe(url => {

      let curUrl = url.toString()

      //sets correct service based on url
      this.list = this.transactions
      this.curList = curUrl
      this.currentType = curUrl === 'buyings' ? 'BUY' : 'SELL'

      //initialize service and configure views
      this.list.init('-date', this.currentType, {limit: 20, reverse:false})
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
    this.router.navigate([`transactions/transaction-detail/${this.curList}/new`])
  }

  navDetail(transaction: Transaction){
    this.router.navigate([`transactions/transaction-detail/${this.curList}/${transaction._id}`], { state: { list: this.curList } })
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
