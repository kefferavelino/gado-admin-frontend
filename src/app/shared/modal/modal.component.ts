import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';

@Component({
    selector: 'gadm-modal',
    templateUrl: './modal.component.html',
    styleUrls: ['./modal.component.scss'],
    standalone: false
})
export class ModalComponent implements OnInit {

  @Input() state: any
  @Input() width: string = '60%'
  @Input() title: string = ''
  @Output() onClose = new EventEmitter<any>()


  isOpen: boolean = false

  constructor() { }

  ngOnInit() {
    //console.log(this.state)
  }

  show(): void{
    this.isOpen = true
  }

  close(): void{
    this.onClose.emit()
    this.isOpen = false
  }

  closeByClickOutside(id: string): void {
    if(id === 'modal'){
      this.close()
    }
  }

  toggle(): void{
    this.isOpen = !this.isOpen
  }
}
