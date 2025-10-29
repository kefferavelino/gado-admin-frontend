import { Component, OnInit, OnChanges, OnDestroy, Input } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router'

import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

import * as dayjs from 'dayjs'

import { Animal } from 'src/app/core/models/animal.model'
import { BasicEvent } from 'src/app/core/models/events.model'

import { CattleService } from '../../cattle.service'
import { GlobalService } from 'src/app/core/services/global.service';

@Component({
    selector: 'gadm-animal-timeline',
    templateUrl: './animal-timeline.component.html',
    styleUrls: ['./animal-timeline.component.scss'],
    standalone: false
})
export class AnimalTimelineComponent implements OnInit, OnChanges, OnDestroy {

  @Input() curAnimal: Animal
  @Input() animalList: string

  timeline: Observable<BasicEvent[]>

  constructor (private cattle: CattleService,
               public router: Router,
               private route: ActivatedRoute,
               private global: GlobalService) {  }

  ngOnInit() {
  }

  ngOnChanges(){
    this.timeline = this.cattle.getAnimalEvents(this.animalList, this.curAnimal._id).pipe(
      map(events => events.map((event, i, events) => {
        let interval: number
        if(events[i+1]) interval = this.interval(event.date, events[i+1].date)
        const {value, ...eventDetails}= this.global.eventTypes.filter(eventType => eventType.value === event.event)[0]
        return {...event, ...eventDetails, int: interval}
      }))
    )
  }

  ngOnDestroy(){

  }

  navToEvent(event:string, path: string){
    let nav: any
    if(event === null || !event) nav = ['.'];
    else nav = [path, event]
    this.router.navigate(nav, { relativeTo: this.route })
  }

  logE(e: any){
    console.log(e)
  }

  dateFormat(datestring: string){
    return dayjs(datestring).format('DD/MM/YYYY')
  }

  private interval(initialDate:string, finalDate: string){
    return dayjs(finalDate).diff(initialDate, 'years', true)
  }

}
