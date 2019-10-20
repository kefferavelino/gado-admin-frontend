import { Component, ViewChild } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { Observable, Subscription } from 'rxjs'
import { take, debounceTime, distinctUntilChanged } from 'rxjs/operators';

import { BaseEventDetailComponent } from '../base-event-detail.component'
import { ModalComponent } from 'src/app/shared/modal/modal.component'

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
  hasMount: boolean = false
  curAnimal = {}
  animalModalState = {
  }
  eventFormSubscription: Subscription

  //initialize forms
  animalForm = new FormGroup({
    id: new FormControl(undefined),
    _id: new FormControl(undefined),
    handlingId: new FormControl(undefined),
    birth: new FormControl(undefined),
    brand: new FormControl(undefined),
    breeder: new FormControl(undefined),
    age: new FormControl(undefined),
    color: new FormControl(undefined),
    breed: new FormControl(undefined),
    category: new FormControl(undefined),
    class: new FormControl(undefined),
    sex: new FormControl(undefined),
    lot: new FormControl(undefined),
    name: new FormControl(undefined),
    sire: new FormControl(undefined),
    sireType: new FormControl(undefined),
    dam: new FormControl(undefined),
    active: new FormControl(undefined),
    entry: new FormControl(undefined),
    exit: new FormControl(undefined),
    obs: new FormControl(undefined),
    type: new FormControl(undefined),
    sisbov: new FormGroup({
      id: new FormControl(undefined),
      date: new FormControl(undefined),
    })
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
      debounceTime(10),
      distinctUntilChanged(),
    ).subscribe(event => {
      //sets hasMount flag
      this.hasMount = !!event.mount
      //updates mounts options based on dam selection
      if(event.dam && event.dam._id)
        this.mountOptions = this.event.getAllMountsByDam(event.dam._id)
      //updates gestation based on mount and date
      if(event.mount && event.mount.date && event.date)
        this.gestation = moment(event.date).diff(event.mount.date, 'days')
        this.eventForm.get('gestation').setValue(this.gestation, {emitEvent: false})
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

  logE(event: any){
    console.log(event)
  }

  navToMount(mount: Mount): void{
    let nav = ['/event/mount-detail/', mount._id]
    this.router.navigate(nav)
  }

  newCalf = (calf?: string) => {
    this.animalForm.patchValue({
      handlingId: calf,
      name: calf,
      birth: this.eventForm.get('date'),
      sire: this.eventForm.get('sire'),
      dam: this.eventForm.get('dam'),
    })
    this._patchAnimalByEvent(this.animalForm, this.eventForm)
    this.cattleModal.show()
  }

  newMount = (mount?: string) => {
    this.mountModal.show()
  }

  private displayMount(event?: Mount): string | undefined {
    return event ? `${moment(event.date).format('DD/MM/YYYY')} | ${event.type} | ${event.sire.name}` : undefined;
  }

  private _patchAnimalByEvent(animalForm: FormGroup, eventForm: FormGroup): void {
    let patchValue = eventForm.value

    if(patchValue.calf) patchValue.handlingId = patchValue.calf.padStart(6, "0")
    if(patchValue.calf) patchValue.name = patchValue.calf.padStart(6, "0")
    patchValue.breeder = this.global.default.breeder
    patchValue.brand = this.global.default.brand

    if(patchValue.date) patchValue.birth = patchValue.date
    if(patchValue.sire) patchValue.sireType = patchValue.sire.type
    if(patchValue.dam) patchValue.damType = patchValue.dam.type

    console.log(patchValue)

    animalForm.patchValue(patchValue)
  }

}
