import { Component, OnInit, Input } from '@angular/core';

@Component({
  selector: 'gadm-index-card',
  templateUrl: './index-card.component.html',
  styleUrls: ['./index-card.component.scss']
})
export class IndexCardComponent implements OnInit {

  @Input()icon: string;
  @Input()title: string;
  @Input()value: string;
  @Input()color: 'color0' | 'color1' | 'color2' | 'color3' | 'color4';

  constructor() { }

  ngOnInit() {
  }

}
