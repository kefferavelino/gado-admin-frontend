import { Component, ViewChild } from '@angular/core';
import { UntypedFormControl, UntypedFormGroup, Validators } from '@angular/forms';
import { Observable, Subscription } from 'rxjs'
import { take, debounceTime, distinctUntilChanged } from 'rxjs/operators';

import { EventDetailComponent } from '../event-detail/event-detail.component'
import { ModalComponent } from 'src/app/shared/modal/modal.component'

import { Mount, Calving } from 'src/app/core/models/events.model'

import * as dayjs from 'dayjs';


@Component({
    selector: 'gadm-calving-detail',
    templateUrl: './calving-detail.component.html',
    styleUrls: ['./calving-detail.component.scss'],
    standalone: false
})
export class CalvingDetailComponent extends EventDetailComponent {

  curEvent: Calving
  mountOptions: Observable<Mount[]>
  gestation: number = 0
  hasMount: boolean = false
  curMount: any = {}
  curAnimal = {}
  animalModalState = {}
  eventFormSubscription: Subscription

  //initialize forms
  animalForm = new UntypedFormGroup({
    id: new UntypedFormControl(undefined),
    _id: new UntypedFormControl('new', Validators.required),
    handlingId: new UntypedFormControl(undefined, Validators.required),
    birth: new UntypedFormControl(undefined, Validators.required),
    brand: new UntypedFormControl(this.global.default.brand, Validators.required),
    breeder: new UntypedFormControl(this.global.default.breeder, Validators.required),
    age: new UntypedFormControl(undefined),
    color: new UntypedFormControl(undefined),
    breed: new UntypedFormControl('XX', Validators.required),
    category: new UntypedFormControl('BEZ'),
    class: new UntypedFormControl('BO'),
    sex: new UntypedFormControl('M', Validators.required),
    lot: new UntypedFormControl(undefined),
    name: new UntypedFormControl(undefined, Validators.required),
    sire: new UntypedFormControl(undefined),
    sireType: new UntypedFormControl(undefined),
    dam: new UntypedFormControl(undefined),
    damType: new UntypedFormControl('Cattle'),
    active: new UntypedFormControl(true, Validators.required),
    entry: new UntypedFormControl(undefined),
    exit: new UntypedFormControl(undefined),
    property: new UntypedFormControl(undefined),
    obs: new UntypedFormControl(undefined),
    type: new UntypedFormControl('Cattle', Validators.required),
    sisbov: new UntypedFormGroup({
      id: new UntypedFormControl(undefined),
      date: new UntypedFormControl(undefined),
    })
  })

  //mountForm definition
  mountForm = new UntypedFormGroup({
    _id : new UntypedFormControl(undefined),
    date : new UntypedFormControl(undefined),
    dam : new UntypedFormControl(undefined),
    sire : new UntypedFormControl(undefined),
    type : new UntypedFormControl(undefined),
    confirmed : new UntypedFormControl(undefined),
    property: new UntypedFormControl(undefined),
    obs : new UntypedFormControl(undefined),
  })

  //eventForm definition
  eventForm = new UntypedFormGroup({
    _id : new UntypedFormControl(undefined),
    id : new UntypedFormControl(undefined),
    date : new UntypedFormControl(dayjs().format('YYYY-MM-DD')),
    dam : new UntypedFormControl(undefined),
    sire : new UntypedFormControl(undefined),
    calf : new UntypedFormControl(undefined),
    mount: new UntypedFormControl(undefined),
    gestation: new UntypedFormControl(0),
    property: new UntypedFormControl(undefined),
    obs : new UntypedFormControl(undefined),
  })

  @ViewChild('cattleModal', {static: false}) cattleModal: ModalComponent
  @ViewChild('mountModal', {static: false}) mountModal: ModalComponent


  ngOnInit(){
    this.curCollection = 'calvings'
    super.ngOnInit()
    console.log(this.isNew)

    this.eventFormSubscription = this.eventForm.valueChanges.pipe(
      debounceTime(2),
      distinctUntilChanged(),
    ).subscribe(event => {
      //sets hasMount flag
      this.hasMount = !!event.mount
      //updates mounts options based on dam selection
      if(event.dam && event.dam._id)
        this.mountOptions = this.events.getAllMountsByDam(event.dam._id)
      //updates gestation based on mount and date
      if(event.mount && event.mount.date && event.date){
        this.gestation = dayjs(event.date).diff(event.mount.date, 'days')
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
    ).subscribe(() => {
      if(this.isNew) this.newCalf()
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
      this.mountOptions = this.events.getAllMountsByDam(this.curEvent.dam._id)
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

  newCalf = () => {
    this._patchAnimalByEvent()
    this.cattleModal.show()
  }

  newMount = () => {
    this._patchMountByCalving()
    this.mountModal.show()
  }

  updateMount(mount: Mount): void {
    this.eventForm.get('mount').setValue(mount, {emitEvent: false})
    this.mountModal.close()
  }

  updateCalf(): void{
    const property = this.farm.activeFarm?.uid || this.global.default.property
    this.eventForm.get('calf').setValue({ ...this.animalForm.value, property }, {emitEvent: false})
  }

  private _displayMount(event?: Mount): string | undefined {
    return event ? `${event.sire.name} | ${dayjs(event.date).format('DD/MM/YYYY')} | ${event.type}` : undefined;
  }

  private _patchAnimalByEvent(): void {
    let patchValue = this.eventForm.getRawValue()
    patchValue._id = 'new'
    if(patchValue.calf && (typeof(patchValue.calf) === 'string')) {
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
    if(dayjs(this.eventForm.value.date).isValid()) patchValue.date = dayjs(this.eventForm.value.date).subtract(283, 'days').format('YYYY-MM-DD')
    this.mountForm.patchValue(patchValue)
  }
}
