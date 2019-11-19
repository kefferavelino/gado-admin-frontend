import { Component} from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { Subscription } from 'rxjs'
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';

import { BaseEventDetailComponent } from '../base-event-detail.component'

import { Death } from 'src/app/core/models/events.model'
import { Animal } from 'src/app/core/models/animal.model'

import { ActivatedRoute, Router } from '@angular/router'
import { EventDetailService } from '../event-detail/event-detail.service'
import { GlobalService } from 'src/app/core/services/global.service';
import { MessagingService } from 'src/app/core/services/messaging.service'

import * as moment from 'moment';

@Component({
  selector: 'gadm-death-detail',
  templateUrl: './death-detail.component.html',
  styleUrls: ['./death-detail.component.scss']
})
export class DeathDetailComponent extends BaseEventDetailComponent {

  constructor(protected event: EventDetailService,
              protected message: MessagingService,
              protected global: GlobalService,
              protected router: Router,
              protected route: ActivatedRoute) {
    super(event, message, global, router, route)
  }

  curCollection = 'deaths'
  curEvent: Death

  dead: Animal

  eventFormSubscription: Subscription

  //eventForm definition
  eventForm = new FormGroup({
    _id : new FormControl(undefined),
    id : new FormControl(undefined),
    date : new FormControl(undefined),
    dead : new FormControl(undefined),
    cause : new FormControl(undefined),
    age : new FormControl(undefined),
    obs : new FormControl(undefined),
  })

  ngOnInit(){
    super.ngOnInit()

    this.eventFormSubscription = this.eventForm.valueChanges.pipe(
      debounceTime(100),
      distinctUntilChanged(),
    ).subscribe(event => {
      //updates dead age
      if(event.date && event.dead){
        let age: string
        if(event.dead.birth) age = moment(event.date).diff(event.dead.birth, 'years', true).toFixed(2)
        this.eventForm.get('age').setValue(age, {emitEvent: false})
      }
    })
  }

  ngOnDestroy(){
  }

  refresh(): void{
    this.eventForm.reset()
    this.curEvent.age = this._roundAge(this.curEvent.age)
    this.eventForm.patchValue(this.curEvent)
  }


  private _roundAge(age: number){
    return Math.round(age*100)/100
  }

}
