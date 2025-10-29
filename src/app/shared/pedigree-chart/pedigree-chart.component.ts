import { Component, OnInit, Input } from '@angular/core';
import { Router } from '@angular/router';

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
    styleUrls: ['./pedigree-chart.component.scss'],
    standalone: false
})
export class PedigreeChartComponent implements OnInit {

  @Input() pedigree: Pedigree

  constructor(private router: Router) { }

  ngOnInit() {
  }

  navToAnimal(animal){
    let nav: any
    animal.type === 'Cattle' ? nav = [`cattle/animal-detail/${animal._id}`] : nav = [`cattle/sire-detail/${animal._id}`]
    this.router.navigate(nav)
  }

  logE(e) {console.log(e)}

}
