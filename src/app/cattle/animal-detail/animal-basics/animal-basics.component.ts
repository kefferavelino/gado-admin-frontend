import { Component, OnInit, Input } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';

import { GlobalService } from 'src/app/core/services/global.service';


@Component({
    selector: 'gadm-animal-basics',
    templateUrl: './animal-basics.component.html',
    styleUrls: ['./animal-basics.component.scss'],
    standalone: false
})
export class AnimalBasicsComponent implements OnInit {

  @Input() animalForm: UntypedFormGroup

  sexOptions = this.global.sexOptions
  breedOptions = this.global.breedOptions
  classOptions = this.global.classOptions
  categoryOptions = this.global.categoryOptions

  constructor(private global: GlobalService) { }

  ngOnInit() {
  }

  displayFn(opt: any): string {
    return opt ? `${opt.value ? opt.value : opt}` : null;
  }

}
