import { Component, OnInit, Input } from '@angular/core';

@Component({
    selector: 'gadm-btn-icon',
    templateUrl: './btn-icon.component.html',
    styleUrls: ['./btn-icon.component.scss'],
    standalone: false
})
export class BtnIconComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

  @Input() icon: string

}
