import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';

import { TransactionsComponent } from 'src/app/transactions/transactions/transactions.component';
import { TransactionDetailComponent } from 'src/app/transactions/transaction-detail/transaction-detail.component';


const routes: Routes = [
  {path: '', redirectTo: 'sellings', pathMatch: 'full'},
  {path:'sellings', component: TransactionsComponent},
  {path:'buyings', component: TransactionsComponent},
  {path:'transaction-detail/:type/:id', component: TransactionDetailComponent},
  {path:'transaction-detail/:id', component: TransactionDetailComponent},
];
@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})

export class TransactionsRoutingModule { }
