import { Component} from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';

import { BaseEventDetailComponent } from '../base-event-detail.component'

import { ActivatedRoute, Router } from '@angular/router'
import { EventDetailService } from '../event-detail/event-detail.service'
import { GlobalService } from 'src/app/core/services/global.service';
import { MessagingService } from 'src/app/core/services/messaging.service'

@Component({
  selector: 'gadm-weaning-detail',
  templateUrl: './weaning-detail.component.html',
  styleUrls: ['./weaning-detail.component.scss']
})
export class WeaningDetailComponent extends BaseEventDetailComponent {

  constructor(protected event: EventDetailService,
              protected message: MessagingService,
              protected global: GlobalService,
              protected router: Router,
              protected route: ActivatedRoute) {
    super(event, message, global, router, route)
  }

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
