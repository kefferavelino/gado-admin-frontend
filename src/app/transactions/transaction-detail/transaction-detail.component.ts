import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router'
import { FormControl, FormGroup, FormArray, Validators } from '@angular/forms';
import { Subscription } from 'rxjs'

import { Transaction } from 'src/app/core/models/transaction.model'
import { Animal } from 'src/app/core/models/animal.model'

import { TransactionDetailService } from './transaction-detail.service'
import { MessagingService } from 'src/app/core/services/messaging.service'

import * as moment from 'moment';

@Component({
  selector: 'gadm-transaction-detail',
  templateUrl: './transaction-detail.component.html',
  styleUrls: ['./transaction-detail.component.scss']
})
export class TransactionDetailComponent implements OnInit, OnDestroy {

  cattleSubscription: Subscription
  paramSubscription: Subscription
  navSubscription: Subscription

  currentID: string
  curTransaction: Transaction

  navNext: string
  navPrev: string

  //initialize forms
  transactionForm = new FormGroup({
    _id : new FormControl(undefined, Validators.required),
    id : new FormControl(undefined),
    date : new FormControl(undefined, Validators.required),
    counterpart : new FormControl(undefined, Validators.required),
    type : new FormControl(undefined, Validators.required),
    transactionValue : new FormControl(undefined),
    cattle: new FormArray ([]),
    total: new FormControl(undefined),
    lotSize: new FormControl(undefined),
    obs : new FormControl(undefined),
  })

  constructor(private transaction: TransactionDetailService,
              private message: MessagingService,
              private router: Router,
              private route: ActivatedRoute) { }

  ngOnInit() {
    // gets current animal info by url-param
    this.paramSubscription = this.route.params.subscribe(params => {
      this.currentID = params.id
      this.cattleSubscription = this.transaction.getTransactionById(this.currentID).subscribe(
        animal => {
           this.curTransaction = animal
           this.refresh()
        }
      )
      //gets prev and next navigation links
      this.navSubscription = this.transaction.getNav(this.currentID).subscribe(nav => {
        this.navNext = nav.next
        this.navPrev = nav.prev
      })
    })
  }

  ngOnDestroy(){
    if(this.cattleSubscription) this.cattleSubscription.unsubscribe()
    if(this.paramSubscription) this.paramSubscription.unsubscribe()
    if(this.navSubscription) this.navSubscription.unsubscribe()
    if(this.curTransaction) this.curTransaction = undefined
  }

  get cattle() {
    return this.transactionForm.get('cattle') as FormArray;
  }

  nav_prev():void{
    if(this.navPrev) this.router.navigateByUrl(this.router.url.replace(this.currentID, this.navPrev))
  }

  nav_next():void{
    if(this.navNext) this.router.navigateByUrl(this.router.url.replace(this.currentID, this.navNext))
  }

  save(): void {
    console.log(this.transactionForm.value)
  }

  exit(): void{
      let curExitUrl: string = (this.curTransaction.type === 'SELL' ? 'sellings' : 'buyings')

      this.router.navigate([`/transactions/${curExitUrl}`])
  }

  refresh(): void{
    let arr = <FormArray>this.transactionForm.controls.cattle
    //clear FormArray
    arr.clear()
    //pushes new items to array forEach item in curTransaction
    this.curTransaction.cattle.forEach(item => {
      arr.push(new FormGroup({
               animalId: new FormControl(undefined, Validators.required),
               value: new FormControl(undefined, Validators.required)
             }))
    })
    this.transactionForm.reset()
    this.transactionForm.patchValue(this.curTransaction)
  }

  displayFn = (animal: Animal | undefined) => {
    return animal
          // ? (animal.name ? animal.name : animal.id) + ' (' + animal.breed + ') ' + `- ${animal.age} anos`
          ? `${animal.name} (${animal.breed}) | ${animal.sex} | ${this._calculateAge(animal.birth, this.curTransaction.date)} anos`
          : undefined;
  }

  private _calculateAge(birth:string, outDate?:string){
    if (!outDate) {
      return Math.round(moment().diff(birth, 'years', true)*10)/10
    } else {
      return Math.round(moment(outDate).diff(birth, 'years', true)*10)/10
    }
  }

}
