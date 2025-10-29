import { Component } from '@angular/core';
import { UntypedFormControl, UntypedFormGroup, Validators } from '@angular/forms';
import { AnimalDetailComponent } from 'src/app/cattle/animal-detail/animal-detail.component'


@Component({
    selector: 'gadm-sire-detail',
    templateUrl: './sire-detail.component.html',
    styleUrls: ['./sire-detail.component.scss'],
    standalone: false
})
export class SireDetailComponent extends AnimalDetailComponent {

  animalList: string = 'sires'

  //initialize forms
  animalForm = new UntypedFormGroup({
    _id : new UntypedFormControl(undefined),
    id : new UntypedFormControl(undefined),
    sex : new UntypedFormControl(undefined, Validators.required),
    handlingId : new UntypedFormControl(undefined, Validators.required),
    name : new UntypedFormControl(undefined, Validators.required),
    breed : new UntypedFormControl(undefined, Validators.required),
    breeder : new UntypedFormControl(undefined),
    source : new UntypedFormControl(undefined),
    birth : new UntypedFormControl(undefined),
    type : new UntypedFormControl(undefined),
    obs : new UntypedFormControl(undefined),
    property: new UntypedFormControl(undefined),
  })

  exit(): void{
    this.router.navigate(['cattle/sires'])
  }
}
