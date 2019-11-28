import { Component, OnInit, OnChanges, OnDestroy, Input } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router'

import { Observable } from 'rxjs';

import { Animal } from 'src/app/core/models/animal.model'

import { AnimalDetailService } from '../animal-detail.service'

import { Pedigree } from 'src/app/shared/pedigree-chart/pedigree-chart.component'


@Component({
  selector: 'gadm-animal-pedigree',
  templateUrl: './animal-pedigree.component.html',
  styleUrls: ['./animal-pedigree.component.scss']
})

export class AnimalPedigreeComponent implements OnInit, OnChanges, OnDestroy {

  @Input() curAnimal: Animal
  @Input() animalList: string

  pedigree: Observable<Pedigree>

  constructor (private animal: AnimalDetailService,
               public router: Router,
               private route: ActivatedRoute) {  }

  ngOnInit() {
  }

  ngOnChanges(){
    this.pedigree = this.animal.getAnimalPedigree(this.animalList, this.curAnimal._id)
  }

  ngOnDestroy(){
  }

}
