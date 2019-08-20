import { Component, OnInit } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { Observable, Subscription } from 'rxjs'
import { switchMap, startWith, debounceTime, distinctUntilChanged } from 'rxjs/operators';

import { BaseEventDetailComponent } from '../base-event-detail.component'

import { Mount, Birth } from 'src/app/core/models/events.model'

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

  mountFormSubscription: Subscription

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

    this.mountFormSubscription = this.eventForm.valueChanges.pipe(
      //debounceTime(10),
      distinctUntilChanged(),
    ).subscribe(event => {
      if(event && event.mount && event.mount.date && event.date) {
        this.gestation = moment(event.date).diff(event.mount.date, 'days')
        this.eventForm.get('sire').setValue(event.mount.sire, {emitEvent: false})
      }
    })

  }

  ngOnDestroy(){
    this.mountFormSubscription.unsubscribe()
  }

  refresh(): void{
    this.eventForm.reset()
    this.eventForm.patchValue(this.curEvent)
    this.mountOptions = this.event.getAllMountsByDam(this.curEvent.dam._id)
  }

  logE(event: any){
    console.log(event)
  }

  navToCalving(calvingId: string):string[]{
    return ['/event/mount-detail/', calvingId]
  }

  openSelectOptions(){
    alert('adicionar modal aqui - ')
  }

  displayMount(event?: Mount): string | undefined {
    return event ? `${moment(event.date).format('DD/MM/YYYY')} | ${event.type} | ${event.sire.name}` : undefined;
  }

  save(): void{
    //create variable to update database based on animalForm values
    var updatedCalving = this._correctNullValues(this.eventForm.value)
    //correct date values
    if(updatedCalving.date) updatedCalving.date = this._formatDate(updatedCalving.date)

    this.event.updateEvent(this.curCollection, updatedCalving).subscribe(
      res => {
        this.message.success(`Transação do dia ${res.date} atualizada com sucesso`, 'Boa doutor!')
        this.curEvent = updatedCalving
      },
      err => this.message.error(`Erro: ${err.message}`,'Não deu certo')
    )
  }

}
