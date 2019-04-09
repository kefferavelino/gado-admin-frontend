import { Component, OnInit, Input } from '@angular/core';

import { Animal, Sire } from 'src/app/core/models/animal.model'

import { GlobalService } from 'src/app/core/services/global.service';
import { DbService } from 'src/app/core/services/db.service'

@Component({
  selector: 'gadm-animal-main',
  templateUrl: './animal-main.component.html',
  styleUrls: ['./animal-main.component.scss']
})
export class AnimalMainComponent implements OnInit {

  @Input() curAnimal: Animal

  curParent: Sire|Animal

  cattle: Animal[]
  dams: Animal[]
  sires: Sire[]

  sexOptions = this.global.sexOptions
  breedOptions = this.global.breedOptions
  classOptions = this.global.classOptions
  categoryOptions = this.global.categoryOptions

  constructor(private global: GlobalService,
              private db: DbService) { }

  ngOnInit() {
    //console.log(this.curAnimal)
    this.db.cattle$.subscribe(cattle => {
      this.cattle = cattle
      this.dams = cattle.filter(animal => animal.category == 'REP' && animal.sex =='F')
    })
    this.db.sires$.subscribe(sires => this.sires = sires)
  }

  parentDisplay(parentId: string): string{
    if(parentId === null){
      return 'DESC'
    }
    if (parentId[0] === 'S'){
      this.curParent = this.sires.filter(parent => parent.id === parentId)[0]
      return this.curParent.name + ' (' + this.curParent.breed + ')'
    } else if (parentId[0]==='M' || parentId[0]==='F') {
      this.curParent = this.cattle.filter(parent => parent.id === parentId)[0]
      return this.curParent.name + ' (' + this.curParent.breed + ')'
    } else {
      return parentId
    }

  }

  navToParent(parentId: string):string[]{

    if(parentId === null){
      return ['.']
    }

    if (parentId[0] === 'S'){
      return ['/sire-detail/', parentId]
    } else if (parentId[0]==='M' || parentId[0]==='F') {
      return ['/animal-detail/', parentId]
    } else {
      return ['.']
    }

  }

  defineImg(curBreed: string):string{
    return '/assets/img/' + this.breedOptions.filter(breed => breed.value === curBreed)[0].img
  }
}
