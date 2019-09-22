import { Component, OnInit, Input } from '@angular/core';

@Component({
  selector: 'gadm-modal',
  templateUrl: './modal.component.html',
  styleUrls: ['./modal.component.scss']
})
export class ModalComponent implements OnInit {

  @Input() state: any

  isOpen: boolean = false

  constructor() { }

  ngOnInit() {
  }

  show(): void{
    this.isOpen = true
  }

  close(): void{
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
