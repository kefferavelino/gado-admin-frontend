import { Component } from '@angular/core';
import { UntypedFormControl, UntypedFormGroup } from '@angular/forms';

import { switchMap, startWith, debounceTime, distinctUntilChanged } from 'rxjs/operators';

import { EventDetailComponent } from '../event-detail/event-detail.component'
import { Calving } from 'src/app/core/models/events.model'

import * as dayjs from 'dayjs';

@Component({
    selector: 'gadm-mount-detail',
    templateUrl: './mount-detail.component.html',
    styleUrls: ['./mount-detail.component.scss'],
    standalone: false
})

export class MountDetailComponent extends EventDetailComponent{



  //types from GlobalService
  mountTypes = this.global.mountTypes
  pregnancyCheck = this.global.pregnancyCheck

  //eventForm definition
  eventForm = new UntypedFormGroup({
    _id : new UntypedFormControl(undefined),
    id : new UntypedFormControl(undefined),
    date : new UntypedFormControl(dayjs().format('YYYY-MM-DD')),
    dam : new UntypedFormControl(undefined),
    sire : new UntypedFormControl(undefined),
    type : new UntypedFormControl('INS'),
    confirmed : new UntypedFormControl(undefined),
    calving: new UntypedFormControl(undefined),
    property: new UntypedFormControl(undefined),
    obs : new UntypedFormControl(undefined),
  })

  ngOnInit(){
    this.curCollection = 'mounts'
    super.ngOnInit()

    if(this.eventForm.get('dam'))
    this.filteredDamOptions = this.eventForm.get('dam').valueChanges
    .pipe(
      debounceTime(500),
      distinctUntilChanged(),
      startWith(''),
      switchMap(value => this.events.getFilteredCows(value, this._formatDate(this.eventForm.value.date)))
    );
  }

  logE(event: any){
    console.log(event)
  }

  save(): void {
    this.currentID ??= 'new'
    console.log(this.currentID)
    if(this.currentID === 'new') this.nextEvent = {
      //date: this.eventForm.value.date,
      sire: this.eventForm.value.sire,
      type: 'INS'
    }
    super.save()
  }

  navToCalving(calving: Calving): void{
    let nav = ['/events/calving-detail/', calving._id]
    this.router.navigate(nav)
  }

  displayCalving(event?: Calving): string | undefined {
    return event ? `${dayjs(event.date).format('DD/MM/YYYY')} | ${event.calf.name} (${event.calf.breed})` : undefined;
  }
}
