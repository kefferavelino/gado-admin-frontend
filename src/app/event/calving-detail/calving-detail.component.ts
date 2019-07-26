import { Component} from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';

import { BaseEventDetailComponent } from '../base-event-detail.component'

@Component({
  selector: 'gadm-calving-detail',
  templateUrl: './calving-detail.component.html',
  styleUrls: ['./calving-detail.component.scss']
})
export class CalvingDetailComponent extends BaseEventDetailComponent {

  curCollection= 'calvings'

  //eventForm definition
  eventForm = new FormGroup({
    _id : new FormControl(undefined),
    id : new FormControl(undefined),
    date : new FormControl(undefined),
    dam : new FormControl(undefined),
    sire : new FormControl(undefined),
    calf : new FormControl({undefined, disabled: true}),
    mount: new FormControl(undefined),
    obs : new FormControl(undefined),
  })

  logE(event){
    console.log(event)
  }

  navToCalving(calvingId: string):string[]{
    return ['/event/mount-detail/', calvingId]
  }

  openSelectOptions(){
    alert('adicionar modal aqui')
  }


}
