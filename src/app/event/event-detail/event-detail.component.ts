import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'gadm-event-detail',
  templateUrl: './event-detail.component.html',
  styleUrls: ['./event-detail.component.scss']
})
export class EventDetailComponent implements OnInit {

  constructor() { }

  @Input() header: string
  @Output() action = new EventEmitter<any>()

  ngOnInit() {
  }

  navPrev(comp: any):void{
    if(comp.navPrev) comp.router.navigateByUrl(comp.router.url.replace(comp.currentID, comp.navPrev))
  }

  navNext(comp: any):void{
    if(comp.navNext) comp.router.navigateByUrl(comp.router.url.replace(comp.currentID, comp.navNext))
  }

  refresh(comp: any): void{
    comp.eventForm.reset()
    comp.eventForm.patchValue(comp.curEvent)
  }

  exit(comp: any): void{
    comp.router.navigate([`event/${comp.curCollection}`])
  }


  save(comp: any): void{
    console.log(comp)
  }

}
