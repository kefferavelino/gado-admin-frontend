import { OnInit, OnDestroy, Directive } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router'
import { FormControl, FormGroup } from '@angular/forms';
import { Subscription, Observable, combineLatest } from 'rxjs'
import { mergeMap, switchMap, startWith, debounceTime, distinctUntilChanged, tap, take } from 'rxjs/operators';


import { BasicEvent } from 'src/app/core/models/events.model'
import { Animal, Sire } from 'src/app/core/models/animal.model'

import { FarmService } from 'src/app/core/services/farm.service';
import { PaginatorService } from '../../core/services/paginator.service'
import { CalvingsService } from '../calvings.service'
import { MountsService } from '../mounts.service'
import { WeaningsService } from '../weanings.service'
import { DeathsService } from '../deaths.service'
import { EventDetailService } from './event-detail.service'
import { GlobalService } from 'src/app/core/services/global.service';
import { MessagingService } from 'src/app/core/services/messaging.service'

import * as moment from 'moment';

@Directive()
export class EventDetailComponent implements OnInit, OnDestroy {

  eventSubscription: Subscription
  paramSubscription: Subscription
  navSubscription: Subscription

  currentID: string
  curEvent: BasicEvent
  curCollection: string
  nextEvent: any = {}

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
    property: new FormControl(undefined),
    obs : new FormControl(undefined),
  })

  //dams and sires for autocomplete
  filteredDamOptions: Observable<Animal[]>;
  filteredCalfOptions: Observable<Animal[]>;
  filteredSireOptions: Observable<(Animal|Sire)[]>;
  filteredActiveOptions: Observable<(Animal|Sire)[]>;

  list: PaginatorService

  constructor(private farm: FarmService,
              private mounts: MountsService,
              private calvings: CalvingsService,
              private weanings: WeaningsService,
              private deaths: DeathsService,
              protected event: EventDetailService,
              protected message: MessagingService,
              protected global: GlobalService,
              protected router: Router,
              protected route: ActivatedRoute) { }

  ngOnInit() {
    //set paginator service to be used
    this.list = this[history.state.list] ?? this['mounts']

    // gets current event info by url-param
    this.paramSubscription = this.route.params.pipe(
      tap(params => {
        this.currentID = params.id
        this.isNew = (this.currentID === 'new')
      }),
      switchMap(params => combineLatest(this.event.getEvent(this.curCollection, params.id), this.list.getNav(params.id)))
    ).subscribe(([event,nav]) => {
      this.nav = nav
      this.curEvent = event
      this.refresh()
    })

    //autocomplete options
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

  callFByName(functionName: string){
    this[functionName]()
  }

  refresh(initVal?: any): void{
    this.eventForm.reset()
    this.eventForm.patchValue(initVal || this.curEvent)
  }

  exit(): void{
    this.router.navigate([`events/${this.curCollection}`])
  }

  save(): void{
    const updatedEvent = this._correctNullValues(this.eventForm.value)
    this.nextEvent.date = this.eventForm.value.date ?? moment()
    const saveFn = this.currentID === 'new'
                  ? this.event.createEvent(this.curCollection, updatedEvent)
                  : this.event.updateEvent(this.curCollection, updatedEvent)

    saveFn.pipe(take(1)).subscribe(
      res => {
        this.message.success(`Evento do dia ${res.date} atualizado com sucesso`, 'Boa doutor!')
        if(this.currentID === 'new') this.refresh(this.nextEvent)
      },
      err => this.message.error(`Erro: ${err.message}`,'Não deu certo')
    )
  }

  delete(): void{
    this.message.confirmation('Deseja realmente apagar o registro?', 'Confirmação')
    .pipe(take(1))
    .subscribe(confirm => {
      if(confirm === true){
        this.event.deleteEvent(this.curCollection, this.curEvent).pipe(take(1)).subscribe(
          res => {
            this.message.success(`Evento do dia ${this.curEvent.date} removido com sucesso`, 'Boa doutor!')
            this.exit()
          },
          err => this.message.error(`Erro: ${err.message}`,'Não deu certo')
        )
      }
    })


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
    for (let prop in obj)
      obj[prop] =  (obj[prop] || (obj[prop] === '' ? undefined : obj[prop])) ?? undefined
    return obj
  }
}
