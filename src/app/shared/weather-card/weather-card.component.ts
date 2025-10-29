import { Component, OnInit, Input } from '@angular/core';

@Component({
    selector: 'gadm-weather-card',
    templateUrl: './weather-card.component.html',
    styleUrls: ['./weather-card.component.scss'],
    standalone: false
})
export class WeatherCardComponent implements OnInit {

  @Input()icon: string;
  @Input()title: string;
  @Input()rainValue: string;
  @Input()tempValue: string;
  @Input()source: string;
  @Input()color: 'color0' | 'color1' | 'color2' | 'color3' | 'color4';


  constructor() { }

  ngOnInit() {
  }

}
