import { Component, OnInit, Input } from '@angular/core';
import { FormGroup } from '@angular/forms';

import { GlobalService } from 'src/app/core/services/global.service';

@Component({
  selector: 'gadm-inline-animal',
  templateUrl: './inline-animal.component.html',
  styleUrls: ['./inline-animal.component.scss']
})
export class InlineAnimalComponent implements OnInit {

  constructor(private global: GlobalService) { }

  ngOnInit(): void {
  }

  @Input() animalForm: FormGroup
  @Input() editMode: boolean
  skipFetch: boolean = true

  sexOptions = this.global.sexOptions
  breedOptions = this.global.breedOptions

}
