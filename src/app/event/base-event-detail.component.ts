import { OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router'
import { FormControl, FormGroup } from '@angular/forms';
import { Subscription, Observable } from 'rxjs'
import { map, startWith, debounceTime, distinctUntilChanged } from 'rxjs/operators';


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

  navNext: string
  navPrev: string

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
  dams: Animal[]
  cattle: Animal[]
  sires: (Sire|Animal)[]
  filteredDamOptions: Observable<Animal[]>;
  filteredCalfOptions: Observable<Animal[]>;
  filteredSireOptions: Observable<(Animal|Sire)[]>;

  constructor(public event: EventDetailService,
              public message: MessagingService,
              public global: GlobalService,
              public router: Router,
              public route: ActivatedRoute) { }

  ngOnInit() {
    // gets current animal info by url-param
    this.paramSubscription = this.route.params.subscribe(params => {
      this.currentID = params.id
      this.eventSubscription = this.event.getEvent(this.curCollection, this.currentID).subscribe(
        event => {
           this.curEvent = event
           this.refresh()
        }
      )
      //gets prev and next navigation links
      this.navSubscription = this.event.getNav(this.curCollection, this.currentID).subscribe(nav => {
        this.navNext = nav.next
        this.navPrev = nav.prev
      })
    })

    if(this.eventForm.get('dam'))
    this.filteredDamOptions = this.eventForm.get('dam').valueChanges
    .pipe(
      debounceTime(500),
      distinctUntilChanged(),
      startWith<string | Animal>(''),
      map(value => value ? value : ''),
      map(value => typeof value === 'string' ? value : value.name),
      map(name => name ? this._filterDam(name) : [])
    );

    if(this.eventForm.get('sire'))
    this.filteredSireOptions = this.eventForm.get('sire').valueChanges
    .pipe(
      debounceTime(500),
      distinctUntilChanged(),
      startWith<string | Animal | Sire>(''),
      map(value => value ? value : ''),
      map(value => typeof value === 'string' ? value : value.name),
      map(name => name ? this._filterSire(name) : [])
    );

    if(this.eventForm.get('calf'))
    this.filteredCalfOptions = this.eventForm.get('dam').valueChanges
    .pipe(
      debounceTime(500),
      distinctUntilChanged(),
      startWith<string | Animal>(''),
      map(value => value ? value : ''),
      map(value => typeof value === 'string' ? value : value.name),
      map(name => name ? this._filterCalf(name) : [])
    );

    //initialize cattle lists
    this.event.getAllDams().subscribe(dams => {
      this.dams = dams
      this.cattle = []
    })
    this.event.getAllSires().subscribe(sires => {
      this.sires = sires
    })
  }

  ngOnDestroy(){
    if(this.eventSubscription) this.eventSubscription.unsubscribe()
    if(this.paramSubscription) this.paramSubscription.unsubscribe()
    if(this.navSubscription) this.navSubscription.unsubscribe()
    if(this.curEvent) this.curEvent = undefined
  }

  refresh(): void{
    this.eventForm.reset()
    this.eventForm.patchValue(this.curEvent)
  }

  save(): void{
    //create variable to update database based on animalForm values
    var updatedEvent = this._correctNullValues(this.eventForm.value)
    //correct date values
    if(updatedEvent.date) updatedEvent.date = this._formatDate(updatedEvent.date)

    this.event.updateEvent(this.curCollection, updatedEvent).subscribe(
      res => {
        this.message.success(`Evento do dia ${res.date} atualizado com sucesso`, 'Boa doutor!')
        this.curEvent = updatedEvent
      },
      err => this.message.error(`Erro: ${err.message}`,'Não deu certo')
    )  }

  displayFn(parent?: Animal | Sire): string | undefined {
    return parent ? (parent.name ? parent.name : parent.id) + ' (' + parent.breed + ')' : undefined;
  }


  navToParent(parent: Animal | Sire | undefined):string[]{
    if(parent === null || !parent || !parent._id){
      return ['.']
    }
    if (parent.type === 'Sire'){
      return ['/cattle/sire-detail/', parent._id]
    } else if (parent.type ==='Cattle') {
      return ['/cattle/animal-detail/', parent._id]
    } else {
      return ['.']
    }
  }

  //filters for autocomplete
  private _filterDam(name: string): Animal[] {
    const filterValue = name.toLowerCase();
    return this.dams.filter(option => {
      return (option.handlingId.indexOf(filterValue) != -1) || (option.name.toLowerCase().indexOf(filterValue) != -1)
    });
  }

  private _filterSire(name: string): (Animal|Sire)[] {
    const filterValue = name.toLowerCase();
    return this.sires.filter(option => {
      let nameOption = option.name === null ? '' : option.name.toLowerCase()
      return (nameOption.indexOf(filterValue) != -1)
    });
  }

  private _filterCalf(name: string): Animal[] {
    const filterValue = name.toLowerCase();
    return this.cattle.filter(option => {
      return (option.handlingId.indexOf(filterValue) != -1) || (option.name.toLowerCase().indexOf(filterValue) != -1)
    });
  }

  protected _formatDate(date: string | moment.Moment|null): string|undefined {
    if(date === null || date === 'Invalid Date') return undefined
    else
      return moment(date).format('YYYY-MM-DD')
  }

  protected _correctNullValues(obj: any): any{
    for (let prop in obj) {
      if(obj[prop] === '' ){
        obj[prop] = null
      }
    }
    return obj
  }

  displayDate(date: string): string{
    return moment(date).format('DD/MM/YYYY')
  }

}
