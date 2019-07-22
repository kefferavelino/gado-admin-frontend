import { Component} from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';

import { BaseEventDetailComponent } from '../base-event-detail.component'

@Component({
  selector: 'gadm-mount-detail',
  templateUrl: './mount-detail.component.html',
  styleUrls: ['./mount-detail.component.scss']
})

export class MountDetailComponent extends BaseEventDetailComponent{

  curCollection = 'mounts'

  //types from GlobalService
  mountTypes = this.global.mountTypes
  pregnancyCheck = this.global.pregnancyCheck

  //eventForm definition
  eventForm = new FormGroup({
    _id : new FormControl(undefined),
    id : new FormControl(undefined),
    date : new FormControl(undefined),
    dam : new FormControl(undefined),
    sire : new FormControl(undefined),
    type : new FormControl(undefined),
    confirmed : new FormControl(undefined),
    calving: new FormControl(undefined),
    obs : new FormControl(undefined),
  })

  logE(event){
    console.log(event)
  }

  navToCalving(calvingId: string):string[]{
    return ['/cattle/animal-detail/', calvingId]
  }

}
