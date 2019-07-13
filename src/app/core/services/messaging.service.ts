import { Injectable, Output, EventEmitter } from '@angular/core';
import { ToastrService } from 'ngx-toastr';

@Injectable({
  providedIn: 'root'
})
export class MessagingService {

  constructor(private toastr: ToastrService) { }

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

}
