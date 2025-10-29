import { Component} from '@angular/core';
import { UntypedFormControl, UntypedFormGroup } from '@angular/forms';
import { Subscription } from 'rxjs'
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';

import { EventDetailComponent } from '../event-detail/event-detail.component'

import { Death } from 'src/app/core/models/events.model'
import { Animal } from 'src/app/core/models/animal.model'

import * as dayjs from 'dayjs';

@Component({
    selector: 'gadm-death-detail',
    templateUrl: './death-detail.component.html',
    styleUrls: ['./death-detail.component.scss'],
    standalone: false
})
export class DeathDetailComponent extends EventDetailComponent {


  curEvent: Death

  dead: Animal

  eventFormSubscription: Subscription

  //eventForm definition
  eventForm = new UntypedFormGroup({
    _id : new UntypedFormControl(undefined),
    id : new UntypedFormControl(undefined),
    date : new UntypedFormControl(undefined),
    dead : new UntypedFormControl(undefined),
    cause : new UntypedFormControl(undefined),
    age : new UntypedFormControl(undefined),
    property: new UntypedFormControl(undefined),
    obs : new UntypedFormControl(undefined),
  })

  ngOnInit(){
    this.curCollection = 'deaths'
    super.ngOnInit()

    this.eventFormSubscription = this.eventForm.valueChanges.pipe(
      debounceTime(100),
      distinctUntilChanged(),
    ).subscribe(event => {
      //updates dead age
      if(event.date && event.dead){
        let age: string
        if(event.dead.birth) age = dayjs(event.date).diff(event.dead.birth, 'years', true).toFixed(2)
        this.eventForm.get('age').setValue(age, {emitEvent: false})
      }
    })
  }

  ngOnDestroy(){
    this.eventFormSubscription?.unsubscribe()
    super.ngOnDestroy()
  }
}
