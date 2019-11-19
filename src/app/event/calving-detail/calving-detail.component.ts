import { Component, ViewChild } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Observable, Subscription } from 'rxjs'
import { take, debounceTime, distinctUntilChanged } from 'rxjs/operators';

import { BaseEventDetailComponent } from '../base-event-detail.component'
import { ModalComponent } from 'src/app/shared/modal/modal.component'

import { Mount, Birth } from 'src/app/core/models/events.model'
import { Animal } from 'src/app/core/models/animal.model'

import { ActivatedRoute, Router } from '@angular/router'
import { EventDetailService } from '../event-detail/event-detail.service'
import { GlobalService } from 'src/app/core/services/global.service';
import { MessagingService } from 'src/app/core/services/messaging.service'

import * as moment from 'moment';


@Component({
  selector: 'gadm-calving-detail',
  templateUrl: './calving-detail.component.html',
  styleUrls: ['./calving-detail.component.scss']
})
export class CalvingDetailComponent extends BaseEventDetailComponent {

  constructor(protected event: EventDetailService,
              protected message: MessagingService,
              protected global: GlobalService,
              protected router: Router,
              protected route: ActivatedRoute) {
    super(event, message, global, router, route)
  }

  curCollection = 'calvings'
  curEvent: Birth
  mountOptions: Observable<Mount[]>
  gestation: number = 0
  hasMount: boolean = false
  curMount: any = {}
  curAnimal = {}
  animalModalState = {}
  eventFormSubscription: Subscription

  //initialize forms
  animalForm = new FormGroup({
    id: new FormControl(undefined),
    _id: new FormControl('new', Validators.required),
    handlingId: new FormControl(undefined, Validators.required),
    birth: new FormControl(undefined, Validators.required),
    brand: new FormControl(this.global.default.brand, Validators.required),
    breeder: new FormControl(this.global.default.breeder, Validators.required),
    age: new FormControl(undefined),
    color: new FormControl(undefined),
    breed: new FormControl(undefined, Validators.required),
    category: new FormControl('BEZ'),
    class: new FormControl(undefined),
    sex: new FormControl(undefined, Validators.required),
    lot: new FormControl(undefined),
    name: new FormControl(undefined, Validators.required),
    sire: new FormControl(undefined),
    sireType: new FormControl(undefined),
    dam: new FormControl(undefined),
    damType: new FormControl('Cattle'),
    active: new FormControl(true, Validators.required),
    entry: new FormControl(undefined),
    exit: new FormControl(undefined),
    obs: new FormControl(undefined),
    type: new FormControl('Cattle', Validators.required),
    sisbov: new FormGroup({
      id: new FormControl(undefined),
      date: new FormControl(undefined),
    })
  })

  //mountForm definition
  mountForm = new FormGroup({
    _id : new FormControl(undefined),
    date : new FormControl(undefined),
    dam : new FormControl(undefined),
    sire : new FormControl(undefined),
    type : new FormControl(undefined),
    confirmed : new FormControl(undefined),
    obs : new FormControl(undefined),
  })

  //eventForm definition
  eventForm = new FormGroup({
    _id : new FormControl(undefined),
    id : new FormControl(undefined),
    date : new FormControl(undefined),
    dam : new FormControl(undefined),
    sire : new FormControl(undefined),
    calf : new FormControl(undefined),
    mount: new FormControl(undefined),
    gestation: new FormControl(0),
    obs : new FormControl(undefined),
  })

  @ViewChild('cattleModal', {static: false}) cattleModal: ModalComponent
  @ViewChild('mountModal', {static: false}) mountModal: ModalComponent


  ngOnInit(){
    super.ngOnInit()

    this.eventFormSubscription = this.eventForm.valueChanges.pipe(
      debounceTime(2),
      distinctUntilChanged(),
    ).subscribe(event => {
      //sets hasMount flag
      this.hasMount = !!event.mount
      //updates mounts options based on dam selection
      if(event.dam && event.dam._id)
        this.mountOptions = this.event.getAllMountsByDam(event.dam._id)
      //updates gestation based on mount and date
      if(event.mount && event.mount.date && event.date){
        this.gestation = moment(event.date).diff(event.mount.date, 'days')
        this.eventForm.get('gestation').setValue(this.gestation, {emitEvent: false})
      }
      //updates sires when mount changes
      if(event.mount && event.mount.sire)
        this.eventForm.get('sire').setValue(event.mount.sire, {emitEvent: false})
    })

    //opens cattle modal when added calf number
    this.eventForm.get('calf').valueChanges.pipe(
      debounceTime(1500),
      take(1)
    ).subscribe(calf =>{
      if(this.isNew) this.newCalf(calf)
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

  save(): void {
    //console.log(this.animalForm.value)
    if(this.currentID === 'new') this.eventForm.get('calf').setValue(this.animalForm.value, {emitEvent: false})
    //console.log(this.eventForm.value)
    super.save()
  }

  logE(event: any){
    console.log(event)
  }

  navToMount(mount: Mount): void{
    let nav = ['/event/mount-detail/', mount._id]
    this.router.navigate(nav)
  }

  newCalf = (calf?: string) => {
    this._patchAnimalByEvent(this.animalForm, this.eventForm)
    this.cattleModal.show()
  }

  newMount = (mount?: string) => {
    this._patchMountByCalving(this.mountForm, this.eventForm)
    console.log(this.mountForm.value)
    this.mountModal.show()
  }

  updateMount(mount: Mount): void {
    this.eventForm.get('mount').setValue(mount, {emitEvent: false})
    this.mountModal.close()
  }

  private _displayMount(event?: Mount): string | undefined {
    return event ? `${moment(event.date).format('DD/MM/YYYY')} | ${event.type} | ${event.sire.name}` : undefined;
  }

  private _patchAnimalByEvent(animalForm: FormGroup, eventForm: FormGroup): void {
    let patchValue = eventForm.value
    patchValue._id = 'new'
    if(patchValue.calf) patchValue.handlingId = patchValue.calf.padStart(6, "0")
    if(patchValue.calf) patchValue.name = patchValue.calf.padStart(6, "0")
    if(patchValue.date) patchValue.birth = patchValue.date
    if(patchValue.sire) patchValue.sireType = patchValue.sire.type
    if(patchValue.dam) patchValue.damType = patchValue.dam.type

    animalForm.patchValue(patchValue)
  }

  private _patchMountByCalving(mountForm: FormGroup, eventForm: FormGroup): void {
    let patchValue = eventForm.value
    patchValue.confirmed = true
    patchValue.type = 'MN'
    if(moment(patchValue.date).isValid()) patchValue.date = moment(patchValue.date).subtract(283, 'days').format('YYYY-MM-DD')
    mountForm.patchValue(patchValue)
  }



}
