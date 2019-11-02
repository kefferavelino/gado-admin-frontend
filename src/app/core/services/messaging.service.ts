import { Injectable, Output, EventEmitter } from '@angular/core';
import { Observable } from 'rxjs'
import { ToastrService } from 'ngx-toastr';
import { MatDialog } from '@angular/material/dialog';

import { DialogBoxComponent } from 'src/app/shared/dialog-box/dialog-box.component'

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
    console.log(msg)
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

}
