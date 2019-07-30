import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { TransactionsRoutingModule } from 'src/app/transactions/transactions-routing.module';

import { SharedModule } from '../shared/shared.module';

import { TransactionsComponent } from './transactions/transactions.component';
import { TransactionDetailComponent } from './transaction-detail/transaction-detail.component';

@NgModule({
  declarations: [
    TransactionsComponent,
    TransactionDetailComponent,
  ],
  imports: [
    CommonModule,
    SharedModule,
    TransactionsRoutingModule,
  ]
})
export class TransactionsModule { }
