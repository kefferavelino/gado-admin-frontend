import { OnInit, OnDestroy, Directive, Input, Output, EventEmitter } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router'
import { FormGroup } from '@angular/forms';
import { Subscription, Observable, combineLatest } from 'rxjs'
import { switchMap, startWith, debounceTime, distinctUntilChanged, tap, take } from 'rxjs/operators';


import { BasicEvent } from 'src/app/core/models/events.model'
import { Animal, Sire } from 'src/app/core/models/animal.model'

import { FarmService } from 'src/app/core/services/farm.service';
import { PaginatorService } from '../../core/services/paginator.service'
import { EventsService } from '../events.service'
import { GlobalService } from 'src/app/core/services/global.service';
import { MessagingService } from 'src/app/core/services/messaging.service'

import * as moment from 'moment';
import * as _ from 'lodash'

@Directive()
export class EventDetailComponent implements OnInit, OnDestroy {

  @Input() eventForm: FormGroup
  @Input() editMode: boolean
  @Output() onSave = new EventEmitter<any>()

  eventSubscription: Subscription
  paramSubscription: Subscription
  navSubscription: Subscription

  currentID: string
  curEvent: BasicEvent
  curCollection: string
  nextEvent: any = {}

  isNew: boolean
  skipFetch: boolean

  nav: {
    next:string
    prev:string
  }

  //dams and sires for autocomplete
  filteredDamOptions: Observable<Animal[]>;
  filteredCalfOptions: Observable<Animal[]>;
  filteredSireOptions: Observable<(Animal|Sire)[]>;
  filteredActiveOptions: Observable<(Animal|Sire)[]>;

  list: PaginatorService

  constructor(protected farm: FarmService,
              protected events: EventsService,
              protected message: MessagingService,
              protected global: GlobalService,
              protected router: Router,
              protected route: ActivatedRoute) { }

  ngOnInit() {
    //set paginator service to be used
    this.list = this.events

    // gets current event info by url-param
    if(!this.skipFetch) this.paramSubscription = this.route.params.pipe(
      tap(params => {
        this.currentID = params.id || 'new'
        this.isNew = (this.currentID === 'new')
      }),
      switchMap(params => combineLatest([this.events.getEvent(this.curCollection, this.currentID), this.list.getNav(params.id)]))
    ).subscribe(([event,nav]) => {
      this.nav = nav
      this.curEvent = event
      this.eventForm.patchValue(this.curEvent)
    })

    //autocomplete options
    if(this.eventForm.get('dam'))
    this.filteredDamOptions = this.eventForm.get('dam').valueChanges
    .pipe(
      debounceTime(300),
      distinctUntilChanged(),
      startWith(''),
      switchMap(value => this.events.getFilteredCows(value, this._formatDate(this.eventForm.value.date)))
    );
    if(this.eventForm.get('sire'))
    this.filteredSireOptions = this.eventForm.get('sire').valueChanges
    .pipe(
      debounceTime(300),
      distinctUntilChanged(),
      startWith(''),
      switchMap(value => this.events.getFilteredSires(value, this._formatDate(this.eventForm.value.date)))
    );
    if(this.eventForm.get('dead'))
    this.filteredActiveOptions = this.eventForm.get('dead').valueChanges
    .pipe(
      debounceTime(300),
      distinctUntilChanged(),
      startWith(''),
      switchMap(value => this.events.getFilteredActive(value))
    );
  }

  ngOnDestroy(){
    this.eventSubscription?.unsubscribe()
    this.paramSubscription?.unsubscribe()
    this.navSubscription?.unsubscribe()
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
                  ? this.events.createEvent(this.curCollection, updatedEvent)
                  : this.events.updateEvent(this.curCollection, updatedEvent)

    saveFn.pipe(take(1)).subscribe({
      next: res => {
        this.message.success(`Evento do dia ${res.date} atualizado com sucesso`, 'Boa doutor!')
        this.onSave.emit(res)
        if(this.currentID === 'new') this.refresh(this.nextEvent)
      },
      error: err => this.message.error(`Erro: ${err.message}`,'Não deu certo')
    })
  }

  delete(): void{
    this.message.confirmation('Deseja realmente apagar o registro?', 'Confirmação')
    .pipe(take(1))
    .subscribe(confirm => {
      if(confirm === true){
        this.events.deleteEvent(this.curCollection, this.curEvent).pipe(take(1)).subscribe({
          next: () => {
            this.message.success(`Evento do dia ${this.curEvent.date} removido com sucesso`, 'Boa doutor!')
            this.exit()
          },
          error: err => this.message.error(`Erro: ${err.message}`,'Não deu certo')
        })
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

  private _correctNullValues(obj: any): any{
    return _.omitBy(obj, _.isNil);
  }
}
