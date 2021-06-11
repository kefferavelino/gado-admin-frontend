import { Component, ViewChild } from '@angular/core';
import { FormControl, FormGroup, Validators } from '@angular/forms';
import { Observable, Subscription } from 'rxjs'
import { take, debounceTime, distinctUntilChanged } from 'rxjs/operators';

import { EventDetailComponent } from '../event-detail/event-detail.component'
import { ModalComponent } from 'src/app/shared/modal/modal.component'

import { Animal } from 'src/app/core/models/animal.model'
import { Mount, Calving } from 'src/app/core/models/events.model'

import * as moment from 'moment';


@Component({
  selector: 'gadm-calving-detail',
  templateUrl: './calving-detail.component.html',
  styleUrls: ['./calving-detail.component.scss']
})
export class CalvingDetailComponent extends EventDetailComponent {

  curCollection = 'calvings'
  curEvent: Calving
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
    breed: new FormControl('XX', Validators.required),
    category: new FormControl('BEZ'),
    class: new FormControl('BO'),
    sex: new FormControl('M', Validators.required),
    lot: new FormControl(undefined),
    name: new FormControl(undefined, Validators.required),
    sire: new FormControl(undefined),
    sireType: new FormControl(undefined),
    dam: new FormControl(undefined),
    damType: new FormControl('Cattle'),
    active: new FormControl(true, Validators.required),
    entry: new FormControl(undefined),
    exit: new FormControl(undefined),
    property: new FormControl(undefined),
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
    property: new FormControl(undefined),
    obs : new FormControl(undefined),
  })

  //eventForm definition
  eventForm = new FormGroup({
    _id : new FormControl(undefined),
    id : new FormControl(undefined),
    date : new FormControl(moment().format('YYYY-MM-DD')),
    dam : new FormControl(undefined),
    sire : new FormControl(undefined),
    calf : new FormControl(undefined),
    mount: new FormControl(undefined),
    gestation: new FormControl(0),
    property: new FormControl(undefined),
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
    super.ngOnDestroy()
  }

  refresh(initVal?: any): void{
    this.eventForm.reset()
    this.eventForm.patchValue(initVal || this.curEvent)
    if(this.curEvent.dam)
      this.mountOptions = this.event.getAllMountsByDam(this.curEvent.dam._id)

  }

  save(): void {
    if(this.currentID === 'new') {
      this.updateCalf()
    }
    super.save()
  }

  logE(event: any){
    console.log(event)
  }

  navToMount(mount: Mount): void{
    let nav = ['/events/mount-detail/', mount._id]
    this.router.navigate(nav)
  }

  newCalf = (calf?: string) => {
    this._patchAnimalByEvent()
    this.cattleModal.show()
  }

  newMount = (mount?: string) => {
    this._patchMountByCalving()
    this.mountModal.show()
  }

  updateMount(mount: Mount): void {

    this.eventForm.get('mount').setValue(mount, {emitEvent: false})
    console.log(this.eventForm.value)
    this.mountModal.close()
  }

  updateCalf(): void{
    this.eventForm.get('calf').setValue({...this.animalForm.value, property: this.farm.activeFarm.uid}, {emitEvent: false})
  }

  private _displayMount(event?: Mount): string | undefined {
    return event ? `${event.sire.name} | ${moment(event.date).format('DD/MM/YYYY')} | ${event.type}` : undefined;
  }

  private _patchAnimalByEvent(): void {
    let patchValue = this.eventForm.getRawValue()
    patchValue._id = 'new'
    if(patchValue.calf) {
      patchValue.handlingId = patchValue.calf.padStart(6, "0")
      patchValue.name = patchValue.calf.padStart(6, "0")
    }
    if(patchValue.date) patchValue.birth = patchValue.date
    if(patchValue.sire) {
      patchValue.sireType = patchValue.sire.type
      patchValue.breed = patchValue.sire.breed === 'NE' ? 'NE' : 'XX'
    }
    if(patchValue.dam) patchValue.damType = patchValue.dam.type

    this.animalForm.patchValue(patchValue)
  }

  private _patchMountByCalving(): void {
    let patchValue = this.eventForm.getRawValue()
    patchValue.confirmed = true
    patchValue.type = 'MN'
    if(moment(this.eventForm.value.date).isValid()) patchValue.date = moment(this.eventForm.value.date).subtract(283, 'days').format('YYYY-MM-DD')
    this.mountForm.patchValue(patchValue)
  }



}
