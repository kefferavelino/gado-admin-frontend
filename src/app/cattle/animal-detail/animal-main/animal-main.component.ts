import { Component, OnInit, Input } from '@angular/core';
import { Router } from '@angular/router'
import { FormGroup } from '@angular/forms';

import { Observable } from 'rxjs';
import { switchMap, startWith, debounceTime, distinctUntilChanged, tap } from 'rxjs/operators';

import { Animal, Sire } from 'src/app/core/models/animal.model'
import { BasicEvent } from 'src/app/core/models/events.model'

import { AnimalDetailService } from '../animal-detail.service'
import { GlobalService } from 'src/app/core/services/global.service';

import * as moment from 'moment';

@Component({
  selector: 'gadm-animal-main',
  templateUrl: './animal-main.component.html',
  styleUrls: ['./animal-main.component.scss']
})
export class AnimalMainComponent implements OnInit {

  @Input() curAnimal: Animal
  @Input() animalForm: FormGroup

  breedOptions = this.global.breedOptions
  filteredDamOptions: Observable<Animal[]>;
  filteredSireOptions: Observable<(Animal|Sire)[]>;

  constructor(private global: GlobalService,
              public router: Router,
              private animalService: AnimalDetailService) { }

  ngOnInit() {

  }

  displayEventDate(event?: BasicEvent): string | undefined {
    return event ? `${moment(event.date).format('DD/MM/YYYY')}` : undefined;
  }

  displayFnSelect(opt: any): string {
    return opt.value
  }

  defineImg():string{
    let imagePath = 'nelore.png'
    if(this.curAnimal && this.curAnimal.breed) imagePath = this.breedOptions.filter(breed => breed.value === this.curAnimal.breed)[0].img
    return `/assets/img/${imagePath}`
  }

}
