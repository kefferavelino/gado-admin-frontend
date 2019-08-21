import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'gadm-modal',
  templateUrl: './modal.component.html',
  styleUrls: ['./modal.component.scss']
})
export class ModalComponent implements OnInit {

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

  toggle(): void{
    this.isOpen = !this.isOpen
  }

}
