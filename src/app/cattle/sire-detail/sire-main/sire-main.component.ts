import { Component, OnInit, Input } from '@angular/core';
import { FormGroup } from '@angular/forms';

import { Observable } from 'rxjs';
import { map, startWith } from 'rxjs/operators';

import { Animal, Sire } from 'src/app/core/models/animal.model'

import { GlobalService } from 'src/app/core/services/global.service';

@Component({
  selector: 'gadm-sire-main',
  templateUrl: './sire-main.component.html',
  styleUrls: ['./sire-main.component.scss']
})
export class SireMainComponent implements OnInit {

  @Input() curAnimal: Animal
  @Input() animalForm: FormGroup

  breedOptions = this.global.breedOptions
  sexOptions = this.global.sexOptions

  constructor(private global: GlobalService) { }

  ngOnInit() {
  }

  defineImg(curBreed: string):string{
    if(!curBreed) return '/assets/img/nelore.png'
    return '/assets/img/' + this.breedOptions.filter(breed => breed.value === curBreed)[0].img
  }

}
