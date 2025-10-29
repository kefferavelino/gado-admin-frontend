import { Component, OnInit, Input } from '@angular/core';

@Component({
    selector: 'gadm-market-card',
    templateUrl: './market-card.component.html',
    styleUrls: ['./market-card.component.scss'],
    standalone: false
})
export class MarketCardComponent implements OnInit {

/*
$color-0: #222d32;
$color-1: #114B5F;
$color-2: #1A936F;
$color-3: #88D498;
$color-4: #C6DABF;
$color-5: #F3E9D2;
*/

  @Input()icon: string;
  @Input()title: string;
  @Input()value: string;
  @Input()source: string;
  @Input()trend: "up" | "down" |"flat";
  @Input()color: 'color0' | 'color1' | 'color2' | 'color3' | 'color4';

  constructor() { }

  ngOnInit() {
  }

}
