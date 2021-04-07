import { Component, Input, Output, EventEmitter } from '@angular/core';
import { FormControl, FormGroup } from '@angular/forms';
import { Subscription } from 'rxjs';
import { switchMap, startWith, debounceTime, distinctUntilChanged, take } from 'rxjs/operators';

import { MountDetailComponent } from '../../mount-detail/mount-detail.component'
import { Mount } from 'src/app/core/models/events.model'


@Component({
  selector: 'gadm-mount-detail-inline',
  templateUrl: './mount-detail-inline.component.html',
  styleUrls: ['./mount-detail-inline.component.scss']
})
export class MountDetailInlineComponent extends MountDetailComponent {

  @Input() eventForm: FormGroup
  @Output() onSave = new EventEmitter<any>()

  saveSubscription: Subscription

  ngOnInit(){
    if(this.eventForm.get('dam'))
    this.filteredDamOptions = this.eventForm.get('dam').valueChanges
    .pipe(
      debounceTime(500),
      distinctUntilChanged(),
      startWith(''),
      switchMap(value => this.event.getFilteredDams(value, this._formatDate(this.eventForm.value.date)))
    );

    if(this.eventForm.get('sire'))
    this.filteredSireOptions = this.eventForm.get('sire').valueChanges
    .pipe(
      debounceTime(500),
      distinctUntilChanged(),
      startWith(''),
      switchMap(value => this.event.getFilteredSires(value, this._formatDate(this.eventForm.value.date)))
    );
  }

  // save(): void{
  //   //create variable to update database based on animalForm values
  //   var updatedEvent = this._correctNullValues(this.eventForm.value)
  //
  //   const saveFn =  this.event.createEvent(this.curCollection, updatedEvent)
  //
  //   this.saveSubscription = saveFn.pipe(take(1)).subscribe(
  //     res => {
  //       this.message.success(`Evento do dia ${res.date} atualizado com sucesso`, 'Boa doutor!')
  //       this.onSave.emit(res)
  //     },
  //     err => this.message.error(`Erro: ${err.message}`,'Não deu certo')
  //   )
  // }



}
