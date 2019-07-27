import { Component} from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { Subscription } from 'rxjs'
import { take } from 'rxjs/operators'

import { BaseEventDetailComponent } from '../base-event-detail.component'

import { Death } from 'src/app/core/models/events.model'
import { Animal } from 'src/app/core/models/animal.model'


@Component({
  selector: 'gadm-death-detail',
  templateUrl: './death-detail.component.html',
  styleUrls: ['./death-detail.component.scss']
})
export class DeathDetailComponent extends BaseEventDetailComponent {

  curCollection = 'deaths'
  curEvent: Death

  dead: Animal

  mountFormSubscription: Subscription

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
