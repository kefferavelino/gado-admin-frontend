import { Component } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { AnimalDetailComponent } from 'src/app/cattle/animal-detail/animal-detail.component'


@Component({
  selector: 'gadm-sire-detail',
  templateUrl: './sire-detail.component.html',
  styleUrls: ['./sire-detail.component.scss']
})
export class SireDetailComponent extends AnimalDetailComponent {

  animalList: string = 'sires'

  //initialize forms
  animalForm = new FormGroup({
    _id : new FormControl(undefined),
    id : new FormControl(undefined),
    sex : new FormControl(undefined, Validators.required),
    handlingId : new FormControl(undefined, Validators.required),
    name : new FormControl(undefined, Validators.required),
    breed : new FormControl(undefined, Validators.required),
    breeder : new FormControl(undefined),
    source : new FormControl(undefined),
    birth : new FormControl(undefined),
    type : new FormControl(undefined),
    obs : new FormControl(undefined),
    property: new FormControl(undefined),
  })

  exit(): void{
    this.router.navigate(['cattle/sires'])
  }
}
