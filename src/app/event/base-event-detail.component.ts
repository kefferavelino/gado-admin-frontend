import { OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router'
import { FormControl, FormGroup } from '@angular/forms';
import { Subscription, Observable } from 'rxjs'
import { switchMap, startWith, debounceTime, distinctUntilChanged } from 'rxjs/operators';


import { BasicEvent } from 'src/app/core/models/events.model'
import { Animal, Sire } from 'src/app/core/models/animal.model'

import { EventDetailService } from './event-detail/event-detail.service'
import { GlobalService } from 'src/app/core/services/global.service';
import { MessagingService } from 'src/app/core/services/messaging.service'

import * as moment from 'moment';


export class BaseEventDetailComponent implements OnInit, OnDestroy {

  eventSubscription: Subscription
  paramSubscription: Subscription
  navSubscription: Subscription

  currentID: string
  curEvent: BasicEvent
  curCollection: string

  isNew: boolean

  nav: {
    next:string
    prev:string
  }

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


  //dams and sires for autocomplete
  filteredDamOptions: Observable<Animal[]>;
  filteredCalfOptions: Observable<Animal[]>;
  filteredSireOptions: Observable<(Animal|Sire)[]>;
  filteredActiveOptions: Observable<(Animal|Sire)[]>;

  constructor(public event: EventDetailService,
              public message: MessagingService,
              public global: GlobalService,
              public router: Router,
              public route: ActivatedRoute) { }

  ngOnInit() {
    // gets current animal info by url-param
    this.paramSubscription = this.route.params.subscribe(params => {
      this.currentID = params.id
      this.isNew = (this.currentID === 'new')
      this.eventSubscription = this.event.getEvent(this.curCollection, this.currentID).subscribe(
        event => {
           this.curEvent = event
           this.refresh()
        }
      )
      //gets prev and next navigation links
      this.navSubscription = this.event.getNav(this.curCollection, this.currentID).subscribe(nav => {
        this.nav = nav
      })
    })

    if(this.eventForm.get('dam'))
    this.filteredDamOptions = this.eventForm.get('dam').valueChanges
    .pipe(
      debounceTime(300),
      distinctUntilChanged(),
      startWith(''),
      switchMap(value => this.event.getFilteredCows(value, this._formatDate(this.eventForm.value.date)))
    );

    if(this.eventForm.get('sire'))
    this.filteredSireOptions = this.eventForm.get('sire').valueChanges
    .pipe(
      debounceTime(300),
      distinctUntilChanged(),
      startWith(''),
      switchMap(value => this.event.getFilteredSires(value, this._formatDate(this.eventForm.value.date)))
    );

    if(this.eventForm.get('dead'))
    this.filteredActiveOptions = this.eventForm.get('dead').valueChanges
    .pipe(
      debounceTime(300),
      distinctUntilChanged(),
      startWith(''),
      switchMap(value => this.event.getFilteredActive(value))
    );
  }

  ngOnDestroy(){
    if(this.eventSubscription) this.eventSubscription.unsubscribe()
    if(this.paramSubscription) this.paramSubscription.unsubscribe()
    if(this.navSubscription) this.navSubscription.unsubscribe()
    if(this.curEvent) this.curEvent = undefined
  }

  refresh(): void{
    this.eventForm.reset()
    if(this.curEvent) this.eventForm.patchValue(this.curEvent)
  }

  exit(): void{
    this.router.navigate([`event/${this.curCollection}`])
  }

  save(): void{
    //create variable to update database based on animalForm values
    var updatedEvent = this._correctNullValues(this.eventForm.value)
    //correct date values
    //if(updatedEvent.date) updatedEvent.date = this._formatDate(updatedEvent.date)
    console.log(this.curCollection)
    console.log(updatedEvent)
    const saveFn = this.currentID === 'new'
                  ? this.event.createEvent(this.curCollection, updatedEvent)
                  : this.event.updateEvent(this.curCollection, updatedEvent)

    saveFn.subscribe(
      res => {
        this.message.success(`Evento do dia ${res.date} atualizado com sucesso`, 'Boa doutor!')
        if(this.currentID === 'new') this.refresh()
      },
      err => this.message.error(`Erro: ${err.message}`,'Não deu certo')
    )
  }

  delete(): void{
    console.log('DELETE')
    this.message.confirmation('Deseja realmente apagar o registro?', 'Confirmação').subscribe(ret => console.log(ret))
    // this.event.deleteEvent(this.curCollection, this.curEvent).subscribe(
    //   res => {
    //     this.message.success(`Evento do dia ${this.curEvent.date} removido com sucesso`, 'Boa doutor!')
    //     this.exit()
    //   },
    //   err => this.message.error(`Erro: ${err.message}`,'Não deu certo')
    // )

  }

  displayFn(parent?: Animal | Sire): string | undefined {
    return parent ? `${(parent.name ? parent.name : parent.handlingId)} (${parent.breed})` : undefined;
  }

  navToParent(parent: Animal | Sire | undefined): void{
    let nav: any
    if(parent === null || !parent) nav = ['.'];
    else nav = (parent.type === 'Sire')
            ? ['/cattle/sire-detail/', parent._id]
            : ['/cattle/animal-detail/', parent._id]
    this.router.navigate(nav)
  }

  navToAnimal(animal: Animal | undefined):string[]{
    let nav:any
    if(animal === null || !animal) return ['.'];
    else nav = ['/cattle/animal-detail/', animal._id]
    this.router.navigate(nav)
  }

  //private functions
  protected _formatDate(date: string | moment.Moment|null): string|undefined {
    if(date === null || date === 'Invalid Date')
      return undefined;
    else
      return moment(date).format('YYYY-MM-DD');
  }

  protected _correctNullValues(obj: any): any{
    for (let prop in obj) {
      if(obj[prop] === '' || obj[prop] === null || (obj[prop]._id !== undefined && !obj[prop]._id)){
        obj[prop] = undefined
      }
    }
    return obj
  }
}
