import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router'
import { FormControl, FormGroup } from '@angular/forms';
import { Subscription } from 'rxjs'

import { BasicEvent } from 'src/app/core/models/events.model'

import { EventDetailService } from '../event-detail/event-detail.service'

@Component({
  selector: 'gadm-calving-detail',
  templateUrl: './calving-detail.component.html',
  styleUrls: ['./calving-detail.component.scss']
})
export class CalvingDetailComponent implements OnInit, OnDestroy {

  eventSubscription: Subscription
  paramSubscription: Subscription
  navSubscription: Subscription

  currentID: string
  curEvent: BasicEvent
  curCollection: string = 'calvings'

  navNext: string
  navPrev: string


  eventForm = new FormGroup({
    _id : new FormControl(''),
    id : new FormControl(''),
    date : new FormControl(''),
    dam : new FormControl(''),
    sire : new FormControl(''),
    calf : new FormControl(''),
    obs : new FormControl(''),
  })

  constructor(private event: EventDetailService,
              private router: Router,
              private route: ActivatedRoute) { }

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

}
