import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { Observable, Subscription } from 'rxjs'
import { switchMap, startWith, debounceTime, distinctUntilChanged } from 'rxjs/operators';

import { BaseEventDetailComponent } from '../base-event-detail.component'

import { Mount, Birth } from 'src/app/core/models/events.model'
import { Animal } from 'src/app/core/models/animal.model'

import * as moment from 'moment';


@Component({
  selector: 'gadm-calving-detail',
  templateUrl: './calving-detail.component.html',
  styleUrls: ['./calving-detail.component.scss']
})
export class CalvingDetailComponent extends BaseEventDetailComponent {

  curCollection = 'calvings'
  curEvent: Birth
  mountOptions: Observable<Mount[]>

  gestation: number = 0

  eventFormSubscription: Subscription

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

  ngOnInit(){
    super.ngOnInit()

    this.eventFormSubscription = this.eventForm.valueChanges.pipe(
      debounceTime(100),
      distinctUntilChanged(),
    ).subscribe(event => {
      if(event.dam && event.dam._id)
        this.mountOptions = this.event.getAllMountsByDam(event.dam._id)
      if(event.mount && event.mount.date && event.date)
        this.gestation = moment(event.date).diff(event.mount.date, 'days')
      if(event.mount && event.mount.sire)
        this.eventForm.get('sire').setValue(event.mount.sire, {emitEvent: false})
    })

  }

  ngOnDestroy(){
    this.eventFormSubscription.unsubscribe()
  }

  refresh(): void{
    this.eventForm.reset()
    this.eventForm.patchValue(this.curEvent)
    if(this.curEvent.dam)
      this.mountOptions = this.event.getAllMountsByDam(this.curEvent.dam._id)
  }

  logE(event: any){
    console.log(event)
  }

  navToCalving(calvingId: string):string[]{
    return ['/event/mount-detail/', calvingId]
  }

  navToCalf(calf: Animal | undefined):string[]{
    if(calf === null || !calf) return ['.'];
    return ['/cattle/sire-detail/', calf._id]
  }

  openSelectOptions(){
    alert('adicionar modal aqui - ')
  }

  displayMount(event?: Mount): string | undefined {
    return event ? `${moment(event.date).format('DD/MM/YYYY')} | ${event.type} | ${event.sire.name}` : undefined;
  }

}
