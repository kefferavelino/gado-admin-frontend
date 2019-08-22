import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { TransactionsRoutingModule } from 'src/app/transactions/transactions-routing.module';

import { SharedModule } from '../shared/shared.module';
import { SharedLayoutModule } from '../shared-layout/shared-layout.module';

import { TransactionsComponent } from './transactions/transactions.component';
import { TransactionDetailComponent } from './transaction-detail/transaction-detail.component';

@NgModule({
  declarations: [
    TransactionsComponent,
    TransactionDetailComponent,
  ],
  imports: [
    CommonModule,
    TransactionsRoutingModule,
    SharedModule,
    SharedLayoutModule,
  ]
})
export class TransactionsModule { }
