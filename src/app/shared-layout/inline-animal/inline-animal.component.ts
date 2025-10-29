import { Component, OnInit, OnDestroy, Input } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';
import { Subscription } from 'rxjs';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';

import { GlobalService } from 'src/app/core/services/global.service';

@Component({
    selector: 'gadm-inline-animal',
    templateUrl: './inline-animal.component.html',
    styleUrls: ['./inline-animal.component.scss'],
    standalone: false
})
export class InlineAnimalComponent implements OnInit, OnDestroy {

  formSubscription: Subscription

  constructor(private global: GlobalService) { }

  ngOnInit(): void {
    this.formSubscription = this.animalForm.get('handlingId').valueChanges.pipe(
      debounceTime(500),
      distinctUntilChanged(),
    ).subscribe(handlingId => {
      this.animalForm.get('name').setValue(handlingId)
    })
  }
  ngOnDestroy(): void {

  }

  @Input() animalForm: UntypedFormGroup
  @Input() editMode: boolean
  skipFetch: boolean = true

  sexOptions = this.global.sexOptions
  breedOptions = this.global.breedOptions

}
