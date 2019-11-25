import { Component, OnInit, Input } from '@angular/core';

export interface Pedigree {
  id: string,
  name: string,
  breed: string,
  sire?: Pedigree,
  dam?: Pedigree
}

@Component({
  selector: 'gadm-pedigree-chart',
  templateUrl: './pedigree-chart.component.html',
  styleUrls: ['./pedigree-chart.component.scss']
})
export class PedigreeChartComponent implements OnInit {

  @Input() pedigree: Pedigree

  constructor() { }

  ngOnInit() {
  }

}
