import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router'
import { FormControl, FormGroup, FormArray, Validators } from '@angular/forms';
import { Subscription, Observable, of } from 'rxjs'
import { tap, switchMap, startWith, debounceTime, distinctUntilChanged } from 'rxjs/operators';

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

  transactionSubscription: Subscription
  paramSubscription: Subscription
  navSubscription: Subscription
  formSubscription: Subscription

  currentID: string
  curTransaction: Transaction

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
    type : new FormControl('SELL', Validators.required),
    transactionValue : new FormControl(undefined),
    cattle: new FormArray ([]),
    total: new FormControl(undefined),
    lotSize: new FormControl(undefined),
    obs : new FormControl(undefined),
  })

  filteredAnimalOption: Observable<Animal[]>[] = []

  constructor(private transaction: TransactionDetailService,
              private message: MessagingService,
              private router: Router,
              private route: ActivatedRoute) { }

  ngOnInit() {
    // gets current animal info by url-param
    this.paramSubscription = this.route.params.subscribe(params => {
      this.currentID = params.id
      this.transactionSubscription = this.transaction.getTransactionById(this.currentID).subscribe(
        animal => {
           this.curTransaction = animal
           this.refresh()
        }
      )
      //gets prev and next navigation links
      this.navSubscription = this.transaction.getNav(this.currentID).subscribe(nav => {
        this.nav = nav
      })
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
    if(this.transactionSubscription) this.transactionSubscription.unsubscribe()
    if(this.paramSubscription) this.paramSubscription.unsubscribe()
    if(this.navSubscription) this.navSubscription.unsubscribe()
    if(this.formSubscription) this.formSubscription.unsubscribe()
    if(this.curTransaction) this.curTransaction = undefined
  }

  exit(): void{
      let curExitUrl: string = (this.curTransaction.type === 'SELL' ? 'sellings' : 'buyings')
      this.router.navigate([`/transactions/${curExitUrl}`])
  }

  refresh(): void{
    //clear FormArray
    this.cattle.clear()
    //pushes new items to array forEach item in curTransaction.cattle
    if(!this.curTransaction.cattle) this.curTransaction.cattle = []
    this.curTransaction.cattle.forEach(item => this.addAnimal())
    this.transactionForm.reset()
    this.transactionForm.patchValue(this.curTransaction)
  }

  save(): void {
    //create variable to update database based on animalForm values
    var updatedTransaction = this._correctNullValues(this.transactionForm.value)
    //correct date values
    //if(updatedTransaction.date) updatedTransaction.date = this._formatDate(updatedTransaction.date)

    if(!updatedTransaction.type) updatedTransaction.type = 'SELL'
    console.log(updatedTransaction)
    const saveFn = this.currentID === 'new'
                  ? this.transaction.createTransaction(updatedTransaction)
                  : this.transaction.updateTransaction(updatedTransaction)

    saveFn.subscribe(
      res => {
        this.message.success(`Transação do dia ${res.date} atualizada com sucesso`, 'Boa doutor!')
        this.curTransaction = updatedTransaction
      },
      err => this.message.error(`Erro: ${err.message}`,'Não deu certo')
    )


  }

  delete(): void {
    this.message.confirmation('Deseja realmente apagar o registro?', 'Confirmação').subscribe(confirm => {
      if(confirm === true){
        this.transaction.deleteTransaction(this.curTransaction).subscribe(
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
    this.cattle.insert(0, new FormGroup({
             animal: new FormControl(undefined, Validators.required),
             value: new FormControl(undefined, Validators.required)
           }))
    this._manageFilteredOptions(0)
  }

  delAnimal(index: number){
    this.cattle.removeAt(index)
    this.filteredAnimalOption.splice(index, 1)
  }

  private _manageFilteredOptions(index: number){
    this.filteredAnimalOption.splice(index, 0, this.cattle.at(index).get('animal').valueChanges.pipe(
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
          ? `${animal.name} (${animal.breed}) | ${animal.sex} | ${this._calculateAge(animal.birth, this.curTransaction.date)} anos`
          : undefined;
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
    for (let prop in obj) {
      if(obj[prop] === '' || obj[prop] === null || (obj[prop]._id !== undefined && !obj[prop]._id)){
        obj[prop] = undefined
      }
    }
    return obj
  }

}
