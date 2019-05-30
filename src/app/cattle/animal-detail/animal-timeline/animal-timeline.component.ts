import { Component, OnInit, OnChanges, OnDestroy, Input } from '@angular/core';
import { FormGroup } from '@angular/forms';
import { Observable } from 'rxjs';

import * as moment from 'moment'

import { Animal } from 'src/app/core/models/animal.model'
import { Birth, Mount, Death } from 'src/app/core/models/events.model'

import { EventsService } from 'src/app/core/services/events.service'

@Component({
  selector: 'gadm-animal-timeline',
  templateUrl: './animal-timeline.component.html',
  styleUrls: ['./animal-timeline.component.scss']
})
export class AnimalTimelineComponent implements OnInit, OnChanges, OnDestroy {

  @Input() curAnimal: Animal
  @Input() animalForm: FormGroup

  timeline: any[]

  constructor (private eventsService: EventsService) {  }

  ngOnInit() {
  }

  ngOnChanges(){
    // this.eventsService.eventsByDam$(this.curAnimal.id).subscribe(events => {
    //     this.timeline = events.sort(
    //       ((a,b) => moment(a.date).toDate().getTime() - moment(b.date).toDate().getTime())
    //     )
    //     if(this.curAnimal.weaning) this.timeline.unshift({id:'W', date:this.curAnimal.weaning})
    //     if(this.curAnimal.birth.date) this.timeline.unshift({id:'T', date:this.curAnimal.birth.date})
    // })

    // this.eventsService.eventsByChildId$(this.curAnimal.id).subscribe(events => {
    //   this.timeline = events
    // })
  }

  ngOnDestroy(){

  }

  dateFormat(datestring: string){
    return moment(datestring).format('DD/MM/YYYY')
  }

}
