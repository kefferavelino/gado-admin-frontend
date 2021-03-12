import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router'
import { FormControl, FormGroup, FormArray, Validators } from '@angular/forms';

import { Subscription } from 'rxjs'
import { take } from 'rxjs/operators'

import { EventDetailService } from 'src/app/events/event-detail/event-detail.service';
import { MessagingService } from 'src/app/core/services/messaging.service'

import { Mount, Calving, Weaning, Death, BasicEvent} from 'src/app/core/models/events.model'

import * as moment from 'moment'

@Component({
  selector: 'gadm-event-add-multiple',
  templateUrl: './event-add-multiple.component.html',
  styleUrls: ['./event-add-multiple.component.scss']
})
export class EventAddMultipleComponent implements OnInit,OnDestroy {

  paramSubscription: Subscription
  curCollection: string
  eventsForm: FormGroup

  constructor(private router: Router,
              private route: ActivatedRoute,
              private event: EventDetailService,
              private message: MessagingService,) { }

  ngOnInit(): void {
    this.paramSubscription = this.route.params.subscribe(
      params => {
        this.curCollection = params.eventType
        this.eventsForm = new FormGroup({
          events: new FormArray([
              this.createEvent()
            ])
        })
      }
    )
  }

  ngOnDestroy(): void {
    this.paramSubscription?.unsubscribe()
  }

  callFByName(functionName: string){
    this[functionName]()
  }

  refresh(): void{
    console.log('REFRESH')
  }

  save(){
    console.log(this.eventsForm.value)
    this.event.addMultipleEvents(this.curCollection, this.events.value).forEach(
      event$ => {
        event$.pipe(take(1)).subscribe(
          (res: any) => {this.message.success(`Evento do dia ${res.date} atualizado com sucesso`, 'Boa doutor!')},
          (err: any) => {this.message.error(`Erro: ${err.error?.message}`,'Deu cagada')}
        )
      }
    )
  }

  exit(): void {
    this.router.navigate([`events/${this.curCollection}`])
  }

  get events() {
    return this.eventsForm?.get('events') as FormArray;
  }


  addEvent(){
    const lastEvent = this.events.value.slice(-1).pop()
    this.events.push(this.createEvent(lastEvent))
    console.log(this.events.value)
  }

  delEvent(index: number){
    this.events.removeAt(index)
  }

  createEvent(last?: Mount|Calving|Weaning|Death): FormGroup {
    console.log(last)
    if (this.curCollection === 'mounts') return this.createMount(<Mount>last)
    if (this.curCollection === 'calvings') return this.createCalving(<Calving>last)
    if (this.curCollection === 'weanings') return this.createWeaning(<Weaning>last)
    if (this.curCollection === 'deaths') return this.createDeath(<Death>last)

  }

  createMount(last: Mount): FormGroup {
    return new FormGroup({
        //_id: new FormControl(undefined),
        date: new FormControl(last?.date || moment().format('YYYY-MM-DD'), Validators.required),
        dam: new FormControl('', Validators.required),
        sire: new FormControl(last?.sire, Validators.required),
        type: new FormControl(last?.type || 'INS', Validators.required),
        confirmed: new FormControl(undefined, Validators.required),
      })
  }

  createCalving(last: Calving): FormGroup {
    return new FormGroup({
        //_id: new FormControl(undefined),
        date: new FormControl(last?.date || moment().format('YYYY-MM-DD'), Validators.required),
        dam: new FormControl('', Validators.required),
        sire: new FormControl(last?.sire, Validators.required),
        mount: new FormControl('', Validators.required),
        calf: new FormGroup({
          _id: new FormControl(undefined, Validators.required),
          handlingId: new FormControl('', Validators.required),
          sex: new FormControl(last?.calf.sex, Validators.required),
          breed: new FormControl(last?.calf.breed, Validators.required),
          name: new FormControl(last?.calf.name, Validators.required),
        })
      })
  }

  createWeaning(last: Weaning): FormGroup {
    return new FormGroup({
        //_id: new FormControl(undefined),
        date: new FormControl(last?.date || moment().format('YYYY-MM-DD'), Validators.required),
        calf: new FormControl('', Validators.required),
        dam: new FormControl('', Validators.required),
      })
  }

  createDeath(last: Death): FormGroup {
    return new FormGroup({
        //_id: new FormControl(undefined),
        date: new FormControl(last?.date || moment().format('YYYY-MM-DD'), Validators.required),
        dead: new FormControl('', Validators.required),
        cause: new FormControl(last?.cause),
        age: new FormControl(),
      })
  }

}
