import { Component} from '@angular/core';
import { UntypedFormControl, UntypedFormGroup } from '@angular/forms';

import { EventDetailComponent } from '../event-detail/event-detail.component'

@Component({
    selector: 'gadm-weaning-detail',
    templateUrl: './weaning-detail.component.html',
    styleUrls: ['./weaning-detail.component.scss'],
    standalone: false
})
export class WeaningDetailComponent extends EventDetailComponent {

  //eventForm definition
  eventForm = new UntypedFormGroup({
    _id : new UntypedFormControl(undefined),
    id : new UntypedFormControl(undefined),
    date : new UntypedFormControl(undefined),
    dam : new UntypedFormControl(undefined),
    calf : new UntypedFormControl(undefined),
    property: new UntypedFormControl(undefined),
    obs : new UntypedFormControl(undefined),
  })

  ngOnInit(){
    this.curCollection = 'weanings'
    super.ngOnInit()
  }

}
