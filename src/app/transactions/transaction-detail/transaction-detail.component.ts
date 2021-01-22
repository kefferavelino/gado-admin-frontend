import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router'
import { FormControl, FormGroup, FormArray, Validators } from '@angular/forms';
import { Subscription, Observable, combineLatest } from 'rxjs'
import { tap, switchMap, startWith, debounceTime, distinctUntilChanged, take } from 'rxjs/operators';

import { Transaction } from 'src/app/core/models/transaction.model'
import { Animal } from 'src/app/core/models/animal.model'

import { PaginatorService } from '../../core/services/paginator.service'
import { BuyingsService } from '../buyings.service'
import { SellingsService } from '../sellings.service'
import { TransactionDetailService } from './transaction-detail.service'
import { MessagingService } from 'src/app/core/services/messaging.service'

import * as moment from 'moment';
import * as _ from 'lodash'

@Component({
  selector: 'gadm-transaction-detail',
  templateUrl: './transaction-detail.component.html',
  styleUrls: ['./transaction-detail.component.scss']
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
    property: new FormControl(undefined),
    obs : new FormControl(undefined),
  })

  filteredAnimalOption: Observable<Animal[]>[] = []
  list: PaginatorService

  constructor(private buyings: BuyingsService,
              private sellings: SellingsService,
              private transaction: TransactionDetailService,
              private message: MessagingService,
              private router: Router,
              private route: ActivatedRoute) { }

  ngOnInit() {
    //set paginator service to be used
    this.list = this[history.state.list] ?? this['sellings']
    // gets current transaction info by url-param
    this.paramSubscription = this.route.params.pipe(
      tap(params => {
        this.currentID = params.id
        this.currentType = params.type === 'buying' ? 'BUY' : 'SELL'
      }),
      switchMap(params => combineLatest(this.transaction.getTransactionById(params.id), this.list.getNav(params.id)))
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
        total: value.cattle.reduce((acc, cur) => acc + parseFloat(cur.value), 0) + parseFloat(value.transactionValue)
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
    this.curTransaction.cattle.forEach(item => this.addAnimal())
    this.transactionForm.reset()
    this.transactionForm.patchValue(initVal || this.curTransaction)
  }

  save(): void {

    //create variable to update database based on animalForm values
    let updatedTransaction = this._correctNullValues(this.transactionForm.value)
    updatedTransaction.cattle = updatedTransaction.cattle.map(animal => {
      return {
        animal : this._correctNullValues(animal.animal),
        value: animal.value
      }
    })

    if(!updatedTransaction.type) updatedTransaction.type = 'SELL'
    console.log(updatedTransaction)
    this.nextTransaction = {
      date: updatedTransaction.date,
      type: updatedTransaction.type,
      counterpart: updatedTransaction.counterpart,
    }

    const saveFn = this.currentID === 'new'
                  ? this.transaction.createTransaction(updatedTransaction)
                  : this.transaction.updateTransaction(updatedTransaction)

    saveFn.pipe(take(1)).subscribe(
      res => {
        this.message.success(`Transação do dia ${res.date} atualizada com sucesso`, 'Boa doutor!')
        this.curTransaction = updatedTransaction
        if(this.currentID === 'new') this.refresh(this.nextTransaction)
      },
      err => this.message.error(`Erro: ${err.message}`,'Não deu certo')
    )
  }

  delete(): void {
    this.messageSubscription = this.message.confirmation('Deseja realmente apagar o registro?', 'Confirmação').subscribe(confirm => {
      if(confirm === true){
        this.deleteSubscription = this.transaction.deleteTransaction(this.curTransaction).subscribe(
          res => {
            this.message.success(`Transação do dia ${this.curTransaction.date} removido com sucesso`, 'Boa doutor!')
            this.exit()
          },
          err => this.message.error(`Erro: ${err.message}`,'Não deu certo')
        )
      }
    })
  }

  //Cattle FormArray functions
  get cattle() {
    return this.transactionForm.get('cattle') as FormArray;
  }

  addAnimal(){
    const lastVal = this.cattle.value[this.cattle.value.length - 1]?.value

    if (this.curTransaction.type === 'SELL'){
      this.cattle.push(new FormGroup({
               animal: new FormControl(undefined, Validators.required),
               value: new FormControl(lastVal, Validators.required)
             }))
      this._manageFilteredOptions(0)
    }
    else {
      const lastAnimal = this.cattle.value.slice(-1).pop()?.animal
      this.cattle.push(new FormGroup({
               animal: new FormGroup({
                         _id: new FormControl(undefined),
                         handlingId: new FormControl(undefined, Validators.required),
                         name: new FormControl('', Validators.required),
                         sex: new FormControl(lastAnimal?.sex, Validators.required),
                         breed: new FormControl(lastAnimal?.breed, Validators.required),
                         birth: new FormControl(lastAnimal?.birth, Validators.required),
                         property: new FormControl(this.transaction.activeFarm.uid),
                         active: new FormControl(true),
                         type: new FormControl('Cattle'),
                       }),
               value: new FormControl(lastVal, Validators.required)
             }))
      //console.log(this.cattle.value)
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

  private _manageFilteredOptions(index: number){
    this.filteredAnimalOption.push(this.cattle.at(this.cattle.value.length - 1).get('animal').valueChanges.pipe(
      debounceTime(500),
      distinctUntilChanged(),
      startWith(''),
      //tap(value => console.log(value)),
      switchMap(value => this.transaction.getAnimalOptions(value, this.curTransaction.cattle.map(animal => animal.animal)))
    ))
  }

  displayFn = (animal: Animal | undefined) => {
    return animal
          // ? (animal.name ? animal.name : animal.id) + ' (' + animal.breed + ') ' + `- ${animal.age} anos`
          ? `${animal.name} (${animal.breed}) | ${animal.sex} | ${this._calculateAge(animal.birth, this.transactionForm.value.date)} anos`
          : undefined;
  }

  displayType(type: 'SELL'|'BUY'): string {
    return this.transactionType.filter(transaction => transaction.value === type)[0].display
  }

  //Private functions
  private _calculateAge(birth:string, outDate?:string){
    if (!outDate) {
      return Math.round(moment().diff(birth, 'years', true)*10)/10
    } else {
      return Math.round(moment(outDate).diff(birth, 'years', true)*10)/10
    }
  }

  private _formatDate(date: string | moment.Moment|null): string|undefined {
    if(date === null || date === 'Invalid Date') return undefined
    else
      return moment(date).format('YYYY-MM-DD')
  }

  private _correctNullValues(obj: any): any{
    return _.pickBy(obj, _.identity)
  }

}
