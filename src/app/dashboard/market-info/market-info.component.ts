import { Component, OnInit, Input } from '@angular/core';


import { MarketInfoData } from '../../core/models/cattle-info.model'

@Component({
  selector: 'gadm-market-info',
  templateUrl: './market-info.component.html',
  styleUrls: ['./market-info.component.scss']
})
export class MarketInfoComponent implements OnInit {

  @Input() marketInfo: MarketInfoData[]
  colors = ['color1', 'color2', 'color3', 'color4', 'color0', ]

  constructor() { }

  ngOnInit() {
    
  }

}
