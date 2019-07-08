import { Component, OnInit, Input } from '@angular/core';
import { FormGroup } from '@angular/forms';

import { Observable } from 'rxjs';
import { map, startWith, debounceTime, distinctUntilChanged } from 'rxjs/operators';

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

  cattle: Animal[]
  dams: Animal[]
  sires: (Sire|Animal)[]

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
      startWith<string | Animal>(''),
      map(value => value ? value : ''),
      map(value => typeof value === 'string' ? value : value.name),
      map(name => name ? this._filterDam(name) : [])
    );

    this.filteredSireOptions = this.animalForm.get('sire').valueChanges
    .pipe(
      debounceTime(500),
      distinctUntilChanged(),
      startWith<string | Animal | Sire>(''),
      map(value => value ? value : ''),
      map(value => typeof value === 'string' ? value : value.name),
      map(name => name ? this._filterSire(name) : [])
    );

    //initialize cattle lists
    this.animalService.getAllDams().subscribe(dams => {
      this.dams = dams
    })
    this.animalService.getAllSires().subscribe(sires => {
      this.sires = sires
    })

    // this.cattleService.cattleAll$.subscribe(cattle => {
    //   this.cattle = cattle
    //   this.dams = cattle.filter(animal => animal.category == 'REP' && animal.sex =='F').map(
    //     ({id, handlingId, breed, name}) => {
    //       return <Animal>{id, handlingId, breed, name}
    //     })
    // })
    // this.cattleService.siresAllBasic$.subscribe(sires => this.sires = sires)

  }

  displayFn(parent?: Animal | Sire): string | undefined {
    return parent ? (parent.name ? parent.name : parent.id) + ' (' + parent.breed + ')' : undefined;
  }

  navToParent(parent: Animal | Sire | undefined):string[]{
    if(parent === null || !parent || !parent.id){
      return ['.']
    }
    if (parent.id[0] === 'S'){
      return ['/cattle/sire-detail/', parent._id]
    } else if (parent.id[0]==='M' || parent.id[0]==='F') {
      return ['/cattle/animal-detail/', parent._id]
    } else {
      return ['.']
    }
  }

  defineImg(curBreed: string):string{
    return '/assets/img/' + this.breedOptions.filter(breed => breed.value === curBreed)[0].img
  }

  //filters for autocomplete
  private _filterDam(name: string): Animal[] {
    const filterValue = name.toLowerCase();
    return this.dams.filter(option => {
      return (option.handlingId.indexOf(filterValue) != -1) || (option.name.toLowerCase().indexOf(filterValue) != -1)
    });
  }

  private _filterSire(name: string): (Animal|Sire)[] {
    const filterValue = name.toLowerCase();
    return this.sires.filter(option => {
      let nameOption = option.name === null ? '' : option.name.toLowerCase()
      return (nameOption.indexOf(filterValue) != -1)
    });
  }


}
