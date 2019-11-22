import { Component} from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';

import { BaseEventDetailComponent } from '../base-event-detail.component'

@Component({
  selector: 'gadm-weaning-detail',
  templateUrl: './weaning-detail.component.html',
  styleUrls: ['./weaning-detail.component.scss']
})
export class WeaningDetailComponent extends BaseEventDetailComponent {

  curCollection = 'weanings'

  //eventForm definition
  eventForm = new FormGroup({
    _id : new FormControl(undefined),
    id : new FormControl(undefined),
    date : new FormControl(undefined),
    dam : new FormControl(undefined),
    calf : new FormControl(undefined),
    obs : new FormControl(undefined),
  })

}
