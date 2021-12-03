import { Injectable, Output, EventEmitter } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class LayoutService {

  constructor() { }

  @Output() scroll = new EventEmitter<any>()

  scrollHandler(e: string) {
    this.scroll.emit(e)
  }


}
