import { Component, OnInit, OnChanges, OnDestroy, Input } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router'

import { FormGroup } from '@angular/forms';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

import * as moment from 'moment'

import { Animal } from 'src/app/core/models/animal.model'
import { BasicEvent, Birth, Mount, Death } from 'src/app/core/models/events.model'

import { AnimalDetailService } from '../animal-detail.service'
import { GlobalService } from 'src/app/core/services/global.service';

@Component({
  selector: 'gadm-animal-timeline',
  templateUrl: './animal-timeline.component.html',
  styleUrls: ['./animal-timeline.component.scss']
})
export class AnimalTimelineComponent implements OnInit, OnChanges, OnDestroy {

  @Input() curAnimal: Animal
  @Input() animalForm: FormGroup

  timeline: Observable<BasicEvent[]>

  constructor (private animal: AnimalDetailService,
               public router: Router,
               private route: ActivatedRoute,
               private global: GlobalService) {  }

  ngOnInit() {
  }

  ngOnChanges(){
    this.timeline = this.animal.getAnimalEventsById(this.curAnimal._id).pipe(
      map(events => events.map((event, i, events) => {
        let interval
        if(events[i+1]) interval = this.interval(event.date, events[i+1].date)
        const {value, ...eventDetails}= this.global.eventTypes.filter(eventType => eventType.value === event.event)[0]
        return {...event, ...eventDetails, int: interval}
      }))
    )
    //this.timeline.subscribe(console.log)
  }

  ngOnDestroy(){

  }

  navToEvent(event, path){
    let nav: any
    if(event === null || !event) nav = ['.'];
    else nav = [path, event]
    this.router.navigate(nav, { relativeTo: this.route })
  }

  logE(e){
    console.log(e)
  }

  dateFormat(datestring: string){
    return moment(datestring).format('DD/MM/YYYY')
  }

  private interval(initialDate, finalDate){
    return moment(finalDate).diff(initialDate, 'years', true)
  }

}
