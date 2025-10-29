import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router'
import { UntypedFormControl, UntypedFormGroup, UntypedFormArray, Validators } from '@angular/forms';

import { Subscription } from 'rxjs'

import { EventsService } from 'src/app/events/events.service';
import { MessagingService } from 'src/app/core/services/messaging.service'

import { Mount, Calving, Weaning, Death, AnyEvent } from 'src/app/core/models/events.model'

import { isEqual } from 'lodash'

import * as dayjs from 'dayjs'

@Component({
    selector: 'gadm-event-add-multiple',
    templateUrl: './event-add-multiple.component.html',
    styleUrls: ['./event-add-multiple.component.scss'],
    standalone: false
})
export class EventAddMultipleComponent implements OnInit,OnDestroy {

  paramSubscription: Subscription
  curCollection: string
  eventsForm: UntypedFormGroup
  editMode: 'add'|'edit'

  constructor(private router: Router,
              private route: ActivatedRoute,
              private eventsService: EventsService,
              private message: MessagingService,) { }

  ngOnInit(): void {
    this.paramSubscription = this.route.params.subscribe(
      params => {
        this.curCollection = params.eventType
        this.editMode = 'add'
        this.eventsForm = new UntypedFormGroup({
          events: new UntypedFormArray([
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
    this.eventsForm.reset()
  }


  save(){
    this.message.feedbackAction(this.eventsService.addMultipleEvents(this.curCollection, this.events.value),
                                'events',
                                'save',
                                (res:any)=>this.delEventByObj(res)
                               )
  }

  exit(): void {
    this.router.navigate([`events/${this.curCollection}`])
  }

  get events() {
    return this.eventsForm?.get('events') as UntypedFormArray;
  }


  addEvent(){
    const lastEvent = this.events.value.slice(-1).pop()
    this.events.push(this.createEvent(lastEvent))
  }

  delEvent(index: number){
    this.events.removeAt(index)
  }

  delEventByObj(event: AnyEvent): void{
    //TODO
    const i = this.events.value.findIndex((curEvent: AnyEvent) =>{
      return isEqual(event, curEvent);
    })
    this.events.removeAt(i)
  }

  createEvent(last?: Mount|Calving|Weaning|Death): UntypedFormGroup {
    if (this.curCollection === 'mounts') return this.createMount(<Mount>last)
    if (this.curCollection === 'calvings') return this.createCalving(<Calving>last)
    if (this.curCollection === 'weanings') return this.createWeaning(<Weaning>last)
    if (this.curCollection === 'deaths') return this.createDeath(<Death>last)

  }

  createMount(last: Mount): UntypedFormGroup {
    return new UntypedFormGroup({
        //_id: new FormControl(undefined),
        date: new UntypedFormControl(last?.date || dayjs().format('YYYY-MM-DD'), Validators.required),
        dam: new UntypedFormControl('', Validators.required),
        sire: new UntypedFormControl(last?.sire, Validators.required),
        type: new UntypedFormControl(last?.type || 'INS', Validators.required),
        confirmed: new UntypedFormControl(undefined, Validators.required),
      })
  }

  createCalving(last: Calving): UntypedFormGroup {
    return new UntypedFormGroup({
        //_id: new FormControl(undefined),
        date: new UntypedFormControl(last?.date || dayjs().format('YYYY-MM-DD'), Validators.required),
        dam: new UntypedFormControl('', Validators.required),
        sire: new UntypedFormControl(last?.sire, Validators.required),
        mount: new UntypedFormControl('', Validators.required),
        gestation: new UntypedFormControl(0),
        calf : new UntypedFormControl(undefined),
      })
  }

  createWeaning(last: Weaning): UntypedFormGroup {
    return new UntypedFormGroup({
        //_id: new FormControl(undefined),
        date: new UntypedFormControl(last?.date || dayjs().format('YYYY-MM-DD'), Validators.required),
        calf: new UntypedFormControl('', Validators.required),
        dam: new UntypedFormControl('', Validators.required),
      })
  }

  createDeath(last: Death): UntypedFormGroup {
    return new UntypedFormGroup({
        //_id: new FormControl(undefined),
        date: new UntypedFormControl(last?.date || dayjs().format('YYYY-MM-DD'), Validators.required),
        dead: new UntypedFormControl('', Validators.required),
        cause: new UntypedFormControl(last?.cause),
        age: new UntypedFormControl(),
      })
  }

}
