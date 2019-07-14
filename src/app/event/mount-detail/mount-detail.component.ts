import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router'
import { FormControl, FormGroup } from '@angular/forms';
import { Subscription } from 'rxjs'

import { BasicEvent } from 'src/app/core/models/events.model'

import { EventDetailService } from '../event-detail/event-detail.service'

@Component({
  selector: 'gadm-mount-detail',
  templateUrl: './mount-detail.component.html',
  styleUrls: ['./mount-detail.component.scss']
})
export class MountDetailComponent implements OnInit, OnDestroy {

  eventSubscription: Subscription
  paramSubscription: Subscription
  navSubscription: Subscription

  currentID: string
  curEvent: BasicEvent
  curCollection: string = 'mounts'

  navNext: string
  navPrev: string

  eventForm = new FormGroup({
    _id : new FormControl(''),
    id : new FormControl(''),
    date : new FormControl(''),
    dam : new FormControl(''),
    sire : new FormControl(''),
    type : new FormControl(''),
    confirmed : new FormControl(''),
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

  // nav_prev():void{
  //   this.router.navigate(['/event/mount-detail/'+ this.navPrev])
  // }
  //
  // nav_next():void{
  //   this.router.navigate(['/event/mount-detail/'+ this.navNext])
  // }
  //
  refresh(): void{
    this.eventForm.reset()
    this.eventForm.patchValue(this.curEvent)
  }
  //
  // exit(): void{
  //   this.router.navigate(['event/mounts'])
  // }
  //
  //
  // save(): void{
  //   console.log(this.curEvent)
  // }




}
