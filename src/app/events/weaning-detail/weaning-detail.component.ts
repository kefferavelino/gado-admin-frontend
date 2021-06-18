import { Component} from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';

import { EventDetailComponent } from '../event-detail/event-detail.component'

@Component({
  selector: 'gadm-weaning-detail',
  templateUrl: './weaning-detail.component.html',
  styleUrls: ['./weaning-detail.component.scss']
})
export class WeaningDetailComponent extends EventDetailComponent {

  //eventForm definition
  eventForm = new FormGroup({
    _id : new FormControl(undefined),
    id : new FormControl(undefined),
    date : new FormControl(undefined),
    dam : new FormControl(undefined),
    calf : new FormControl(undefined),
    property: new FormControl(undefined),
    obs : new FormControl(undefined),
  })

  ngOnInit(){
    this.curCollection = 'weanings'
    super.ngOnInit()
  }

}
