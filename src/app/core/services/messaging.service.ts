import { Injectable } from '@angular/core';
import { Observable, EMPTY, merge, of } from 'rxjs'
import { switchMap, take, tap, catchError, map } from 'rxjs/operators'
import { ToastrService } from 'ngx-toastr';
import { MatDialog } from '@angular/material/dialog';

import { DialogBoxComponent } from 'src/app/shared/dialog-box/dialog-box.component'

import { feedbackMessages } from 'src/app/core/config/feedback-messaging'

export interface DialogData {
  title: string
  message: string
  value: boolean
}

@Injectable({
  providedIn: 'root'
})
export class MessagingService {

  constructor(private toastr: ToastrService,
              public dialog: MatDialog) { }

  success(msg: string, msgTitle: string){
    this.toastr.success(msg, msgTitle, {
      timeOut: 3000,
    });
  }

  error(msg: string, msgTitle: string){
    this.toastr.error(msg, msgTitle, {
      timeOut: 3000,
    });
  }

  warn(msg: string, msgTitle: string){
    this.toastr.success(msg, msgTitle, {
      timeOut: 3000,
    });
  }

  confirmation(msg: string, msgTitle: string): Observable<boolean>{
    const dialogRef = this.dialog.open(DialogBoxComponent, {
      width: '250px',
      data: {message: msg, title: msgTitle, value: false}
    });
    return dialogRef.afterClosed()
  }

  feedbackActionAfterConfirm(action$: Observable<any>|Observable<any>[], collection: string, action: string, exitAction?: Function) {
    this.confirmation(feedbackMessages[collection][action].confirm.message(), feedbackMessages[collection][action].confirm.title).pipe(
      take(1),
    ).subscribe(confirm => {
      if(confirm === true) this.feedbackAction(action$, collection, action, exitAction)
    })
  }

  feedbackAction(action$: Observable<any>|Observable<any>[], collection: string, action: string, exitAction?: Function) {
    const actions$ = Array.isArray(action$) ? action$ : [action$] //convert to array if single Observable
    exitAction = exitAction ?? (()=>{}) //converts to null function if none is inputed
    console.log(exitAction)
    actions$.forEach(
      (action$) => {
        action$.pipe(
          take(1),
        ).subscribe({
                next: (res: any) => {
                  console.log(feedbackMessages[collection])
                  this.success(feedbackMessages[collection][action].success.message(res), feedbackMessages[collection][action].success.title)
                  exitAction()
                },
                error: (err: any) => this.error(feedbackMessages[collection][action].error.message(err), feedbackMessages[collection][action].error.title)
        })
      }
    )

  }

}
