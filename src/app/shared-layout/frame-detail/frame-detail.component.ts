import { Component, OnInit, Input, Output, EventEmitter } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router'

@Component({
    selector: 'gadm-frame-detail',
    templateUrl: './frame-detail.component.html',
    styleUrls: ['./frame-detail.component.scss'],
    standalone: false
})
export class FrameDetailComponent implements OnInit {

  constructor(private router: Router,
              private route: ActivatedRoute) { }

  @Input() noHeader: boolean
  @Input() noContentHeader: boolean
  @Input() header: string
  @Input() noDelBtn: boolean
  @Input() nav: {
    next:string
    prev:string
  }
  @Input() inactive: boolean = false
  @Output() action = new EventEmitter<string>()

  ngOnInit() {

  }

  navPrev():void{
    if(this.nav?.prev) this.router.navigate(['../', this.nav.prev], { relativeTo: this.route })
  }

  navNext():void{
    if(this.nav?.next) this.router.navigate(['../', this.nav.next], { relativeTo: this.route })
  }

}
