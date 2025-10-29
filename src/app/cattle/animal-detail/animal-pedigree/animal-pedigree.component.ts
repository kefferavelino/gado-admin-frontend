import { Component, OnInit, OnChanges, OnDestroy, Input } from '@angular/core';
import { Router } from '@angular/router'

import { Observable } from 'rxjs';

import { Animal } from 'src/app/core/models/animal.model'

import { CattleService } from '../../cattle.service'

import { Pedigree } from 'src/app/shared/pedigree-chart/pedigree-chart.component'


@Component({
    selector: 'gadm-animal-pedigree',
    templateUrl: './animal-pedigree.component.html',
    styleUrls: ['./animal-pedigree.component.scss'],
    standalone: false
})

export class AnimalPedigreeComponent implements OnInit, OnChanges, OnDestroy {

  @Input() curAnimal: Animal
  @Input() animalList: string

  pedigree: Observable<Pedigree>

  constructor (private cattle: CattleService,
               public router: Router) {  }

  ngOnInit() {
  }

  ngOnChanges(){
    this.pedigree = this.cattle.getAnimalPedigree(this.animalList, this.curAnimal._id)
  }

  ngOnDestroy(){
  }

}
