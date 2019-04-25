import { Component, OnInit, Input } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';

import { Observable } from 'rxjs';
import { map, startWith } from 'rxjs/operators';

import { Animal, Sire } from 'src/app/core/models/animal.model'

import { GlobalService } from 'src/app/core/services/global.service';
import { DbService } from 'src/app/core/services/db.service'
import { CattleService } from 'src/app/core/services/cattle.service'

@Component({
  selector: 'gadm-animal-main',
  templateUrl: './animal-main.component.html',
  styleUrls: ['./animal-main.component.scss']
})
export class AnimalMainComponent implements OnInit {

  @Input() curAnimal: Animal
  @Input() animalForm: FormGroup

  curParent: Sire|Animal
  cattle: Animal[]
  dams: Animal[]
  sires: Sire[]

  sexOptions = this.global.sexOptions
  breedOptions = this.global.breedOptions
  classOptions = this.global.classOptions
  categoryOptions = this.global.categoryOptions
  filteredDamOptions: Observable<Animal[] | Sire[]>;
  filteredSireOptions: Observable<Animal[] | Sire[]>;

  constructor(private global: GlobalService,
              private cattleService: CattleService,
              private db: DbService) { }

  ngOnInit() {

    this.filteredDamOptions = this.animalForm.get('dam').valueChanges
    .pipe(
      startWith<string | Animal>(''),
      map(value => typeof value === 'string' ? value : value.name),
      map(name => name ? this._filterDam(name) : this.dams.slice())
    );

    this.filteredSireOptions = this.animalForm.get('sire').valueChanges
    .pipe(
      startWith<string | Animal>(''),
      map(value => typeof value === 'string' ? value : value.name),
      map(name => name ? this._filterSire(name) : this.sires.slice())
    );

    //initialize cattle lists
    this.cattleService.cattleAll$.subscribe(cattle => {
      this.cattle = cattle
      this.dams = cattle.filter(animal => animal.category == 'REP' && animal.sex =='F')
    })
    this.cattleService.siresAll$.subscribe(sires => this.sires = sires)

  }

  displayFn(parent?: Animal | Sire): string | undefined {
    return parent ? (parent.name ? parent.name : parent.id) + ' (' + parent.breed + ')' : undefined;
  }

  navToParent(parent: Animal | Sire | undefined):string[]{
    if(parent === null || !parent || !parent.id){
      return ['.']
    }
    if (parent.id[0] === 'S'){
      return ['/sire-detail/', parent.id]
    } else if (parent.id[0]==='M' || parent.id[0]==='F') {
      return ['/animal-detail/', parent.id]
    } else {
      return ['.']
    }
  }

  defineImg(curBreed: string):string{
    return '/assets/img/' + this.breedOptions.filter(breed => breed.value === curBreed)[0].img
  }


  //filters for autocomplete
  private _filterDam(name: string): Animal[] | Sire[] {
    const filterValue = name.toLowerCase();
    return this.dams.filter(option => {
      return (option.handlingId.indexOf(filterValue) != -1) || (option.name.toLowerCase().indexOf(filterValue) != -1)
    });
  }

  private _filterSire(name: string): Animal[] | Sire[] {
    const filterValue = name.toLowerCase();
    return this.sires.filter(option => {
      let nameOption = option.name === null ? '' : option.name.toLowerCase()
      return (option.id.toLowerCase().indexOf(filterValue) != -1) || (nameOption.indexOf(filterValue) != -1)
    });
  }


}
