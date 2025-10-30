import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router'
import { UntypedFormControl, UntypedFormGroup, UntypedFormArray, Validators } from '@angular/forms';
import { Subscription, Observable, combineLatest } from 'rxjs'
import { tap, switchMap, startWith, debounceTime, distinctUntilChanged } from 'rxjs/operators';

import { TransactionedAnimal } from 'src/app/core/models/transaction.model'
import { Animal } from 'src/app/core/models/animal.model'

import { PaginatorService } from '../../core/services/paginator.service'
import { TransactionsService } from '../transactions.service'
import { MessagingService } from 'src/app/core/services/messaging.service'
import { GlobalService } from 'src/app/core/services/global.service'

import * as dayjs from 'dayjs';
import { omitBy, isNil } from 'lodash'

@Component({
    selector: 'gadm-transaction-detail',
    templateUrl: './transaction-detail.component.html',
    styleUrls: ['./transaction-detail.component.scss'],
    standalone: false
})
export class TransactionDetailComponent implements OnInit, OnDestroy {

  transactionSubscription: Subscription
  paramSubscription: Subscription
  navSubscription: Subscription
  formSubscription: Subscription
  messageSubscription: Subscription
  deleteSubscription: Subscription

  currentID: string
  currentType: string
  curTransaction: any

  nextTransaction: any

  nav: {
    next:string
    prev:string
  }

  transactionType = [
      {value: 'SELL', display: 'Venda'},
      {value: 'BUY', display: 'Compra'}
    ]

  //initialize forms
  transactionForm = new UntypedFormGroup({
    _id : new UntypedFormControl(undefined, Validators.required),
    id : new UntypedFormControl(undefined),
    date : new UntypedFormControl(undefined, Validators.required),
    counterpart : new UntypedFormControl(undefined, Validators.required),
    type : new UntypedFormControl(undefined, Validators.required),
    transactionValue : new UntypedFormControl(undefined),
    cattle: new UntypedFormArray ([]),
    total: new UntypedFormControl(undefined),
    lotSize: new UntypedFormControl(undefined),
    property: new UntypedFormControl(undefined),
    obs : new UntypedFormControl(undefined),
  })

  filteredAnimalOption: Observable<Animal[]>[] = []
  list: PaginatorService

  constructor(private transactions: TransactionsService,
              private message: MessagingService,
              private router: Router,
              private route: ActivatedRoute,
              private global: GlobalService) { }

  ngOnInit() {
    //set paginator service to be used
    this.list = this.transactions
    // gets current transaction info by url-param
    this.paramSubscription = this.route.params.pipe(
      tap(params => {
        this.currentID = params.id
        this.currentType = params.type === 'buyings' ? 'BUY' : 'SELL'
      }),
      switchMap(params => combineLatest([this.transactions.getTransactionById(params.id), this.list.getNav(params.id)]))
    ).subscribe(([transaction,nav]) => {
      this.nav = nav
      this.curTransaction = transaction
      this.curTransaction.type = this.currentType
      this.refresh()
    })


    //form subscription to update total value on changes
    this.formSubscription = this.transactionForm.valueChanges.pipe(
      debounceTime(500),
      distinctUntilChanged()
    ).subscribe(value => {
      this.transactionForm.patchValue({
        total: value.cattle.reduce((acc: number, cur: any) => acc + parseFloat(cur.value), 0) + parseFloat(value.transactionValue)
      })
    })
  }

  ngOnDestroy(){
    this.transactionSubscription?.unsubscribe()
    this.paramSubscription?.unsubscribe()
    this.navSubscription?.unsubscribe()
    this.formSubscription?.unsubscribe()
    this.messageSubscription?.unsubscribe()
    this.deleteSubscription?.unsubscribe()
    if(this.curTransaction) this.curTransaction = undefined
  }

  callFByName(functionName: string){
    this[functionName]()
  }

  exit(): void{
      let curExitUrl: string = (this.curTransaction.type === 'SELL' ? 'sellings' : 'buyings')
      this.router.navigate([`/transactions/${curExitUrl}`])
  }

  refresh(initVal?: any): void{
    //clear FormArray
    this.cattle.clear()
    //pushes new items to array forEach item in curTransaction.cattle
    if(!this.curTransaction.cattle) this.curTransaction.cattle = []
    this.curTransaction.cattle.forEach(() => this.addAnimal())
    this.transactionForm.reset()
    this.transactionForm.patchValue(initVal || this.curTransaction)
  }

  save(): void {

    //create variable to update database based on animalForm values
    let updatedTransaction = this._correctNullValues(this.transactionForm.value)
    updatedTransaction.cattle = updatedTransaction.cattle.map((animal: TransactionedAnimal) => {
      return {
        animal : this._correctNullValues(animal.animal),
        value: animal.value
      }
    })

    if(!updatedTransaction.type) updatedTransaction.type = 'SELL'
    this.nextTransaction = {
      date: updatedTransaction.date,
      type: updatedTransaction.type,
      counterpart: updatedTransaction.counterpart,
    }

    const saveFn = this.currentID === 'new'
                  ? this.transactions.createTransaction(updatedTransaction)
                  : this.transactions.updateTransaction(updatedTransaction)
    this.message.feedbackAction(saveFn, 'transactions', 'save', (res: any)=>this.afterSave(res))
  }

  afterSave(res: any){
    this.curTransaction = res
    if(this.currentID === 'new') this.refresh(this.nextTransaction)
  }

  delete(): void {
    this.message.feedbackActionAfterConfirm(this.transactions.deleteTransaction(this.curTransaction), 'transactions', 'delete', ()=>this.exit())
  }

  //Cattle FormArray functions
  get cattle() {
    return this.transactionForm.get('cattle') as UntypedFormArray;
  }

  addAnimal(){
    const lastVal = this.cattle.value[this.cattle.value.length - 1]?.value

    if (this.curTransaction.type === 'SELL'){
      this.cattle.push(new UntypedFormGroup({
               animal: new UntypedFormControl(undefined, Validators.required),
               value: new UntypedFormControl(lastVal, Validators.required)
             }))
      this._manageFilteredOptions()
    }
    else {
      const lastAnimal = this.cattle.value.slice(-1).pop()?.animal
      this.cattle.push(new UntypedFormGroup({
               animal: new UntypedFormGroup({
                         _id: new UntypedFormControl(undefined),
                         handlingId: new UntypedFormControl(undefined, Validators.required),
                         name: new UntypedFormControl('', Validators.required),
                         sex: new UntypedFormControl(lastAnimal?.sex, Validators.required),
                         breed: new UntypedFormControl(lastAnimal?.breed, Validators.required),
                         birth: new UntypedFormControl(lastAnimal?.birth, Validators.required),
                         property: new UntypedFormControl(this.transactions.activeFarm?.uid || this.global.default.property),
                         active: new UntypedFormControl(true),
                         type: new UntypedFormControl('Cattle'),
                       }),
               value: new UntypedFormControl(lastVal, Validators.required)
             }))
    }
  }

  delAnimal(index: number){
    this.cattle.removeAt(index)
    this.filteredAnimalOption.splice(index, 1)
  }

  navToAnimalbyIndex(index: number){
    this.navToAnimal(this.cattle.at(index).value.animal)
  }

  navToAnimal(animal: Animal | undefined):string[]{
    let nav:any
    if(animal === null || !animal) return ['.'];
    else nav = ['/cattle/animal-detail/', animal._id]
    this.router.navigate(nav)
  }

  private _manageFilteredOptions(){
    this.filteredAnimalOption.push(this.cattle.at(this.cattle.value.length - 1).get('animal').valueChanges.pipe(
      debounceTime(500),
      distinctUntilChanged(),
      startWith(''),
      switchMap(value => this.transactions.getAnimalOptions(value, this.curTransaction.cattle.map((animal: any) => animal.animal)))
    ))
  }

  displayFn = (animal: Animal | undefined) => {
    return animal
          ? `${animal.name} (${animal.breed}) | ${animal.sex} | ${this._calculateAge(animal.birth, this.transactionForm.value.date)} anos`
          : undefined;
  }

  displayType(type: 'SELL'|'BUY'): string {
    return this.transactionType.filter(transaction => transaction.value === type)[0].display
  }

  //Private functions
  private _calculateAge(birth:string, outDate?:string){
    if (!outDate) {
      return Math.round(dayjs().diff(birth, 'years', true)*10)/10
    } else {
      return Math.round(dayjs(outDate).diff(birth, 'years', true)*10)/10
    }
  }

  private _correctNullValues(obj: any): any{
    return omitBy(obj, isNil);
  }

}
