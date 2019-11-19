import { Component } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';

import { switchMap, startWith, debounceTime, distinctUntilChanged } from 'rxjs/operators';

import { BaseEventDetailComponent } from '../base-event-detail.component'
import { Mount, Birth } from 'src/app/core/models/events.model'

import { ActivatedRoute, Router } from '@angular/router'
import { EventDetailService } from '../event-detail/event-detail.service'
import { GlobalService } from 'src/app/core/services/global.service';
import { MessagingService } from 'src/app/core/services/messaging.service'

import * as moment from 'moment';


@Component({
  selector: 'gadm-mount-detail',
  templateUrl: './mount-detail.component.html',
  styleUrls: ['./mount-detail.component.scss']
})

export class MountDetailComponent extends BaseEventDetailComponent{

  constructor(protected event: EventDetailService,
              protected message: MessagingService,
              protected global: GlobalService,
              protected router: Router,
              protected route: ActivatedRoute) {
    super(event, message, global, router, route)
  }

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



  ngOnInit(){
    super.ngOnInit()

    if(this.eventForm.get('dam'))
    this.filteredDamOptions = this.eventForm.get('dam').valueChanges
    .pipe(
      debounceTime(500),
      distinctUntilChanged(),
      startWith(''),
      switchMap(value => this.event.getFilteredCows(value, this._formatDate(this.eventForm.value.date)))
    );
  }

  logE(event){
    console.log(event)
  }

  navToCalving(calving: Birth): void{
    let nav = ['/event/calving-detail/', calving._id]
    this.router.navigate(nav)  }

  displayCalving(event?: Birth): string | undefined {
    return event ? `${moment(event.date).format('DD/MM/YYYY')} | ${event.calf.name} (${event.calf.breed})` : undefined;
  }

}
