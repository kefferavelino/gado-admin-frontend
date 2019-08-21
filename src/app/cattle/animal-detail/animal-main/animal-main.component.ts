import { Component, OnInit, Input } from '@angular/core';
import { FormGroup } from '@angular/forms';

import { Observable } from 'rxjs';
import { switchMap, startWith, debounceTime, distinctUntilChanged } from 'rxjs/operators';

import { Animal, Sire } from 'src/app/core/models/animal.model'

import { AnimalDetailService } from '../animal-detail.service'
import { GlobalService } from 'src/app/core/services/global.service';

@Component({
  selector: 'gadm-animal-main',
  templateUrl: './animal-main.component.html',
  styleUrls: ['./animal-main.component.scss']
})
export class AnimalMainComponent implements OnInit {

  @Input() curAnimal: Animal
  @Input() animalForm: FormGroup

  sexOptions = this.global.sexOptions
  breedOptions = this.global.breedOptions
  classOptions = this.global.classOptions
  categoryOptions = this.global.categoryOptions
  filteredDamOptions: Observable<Animal[]>;
  filteredSireOptions: Observable<(Animal|Sire)[]>;

  constructor(private global: GlobalService,
              private animalService: AnimalDetailService) { }

  ngOnInit() {

    this.filteredDamOptions = this.animalForm.get('dam').valueChanges
    .pipe(
      debounceTime(500),
      distinctUntilChanged(),
      startWith(''),
      switchMap(value => this.animalService.getFilteredDams(value))
    );

    this.filteredSireOptions = this.animalForm.get('sire').valueChanges
    .pipe(
      debounceTime(500),
      distinctUntilChanged(),
      startWith(''),
      switchMap(value => this.animalService.getFilteredSires(value))
    );

    console.log(this.animalForm)
  }

  displayFn(parent?: Animal | Sire): string | undefined {
    return parent ? `${(parent.name ? parent.name : parent.id)} (${parent.breed})` : undefined;
  }

  navToParent(parent: Animal | Sire | undefined):string[]{
    if(parent === null || !parent) return ['.'];
    return (parent.type === 'Sire')
            ? ['/cattle/sire-detail/', parent._id]
            : ['/cattle/animal-detail/', parent._id]
  }

  defineImg():string{
    let imagePath = 'nelore.png'
    if(this.curAnimal && this.curAnimal.breed) imagePath = this.breedOptions.filter(breed => breed.value === this.curAnimal.breed)[0].img
    return `/assets/img/${imagePath}`
  }

}
