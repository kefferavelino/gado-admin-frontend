import { Component, OnInit, Input } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';


@Component({
    selector: 'gadm-inline-event',
    templateUrl: './inline-event.component.html',
    styleUrls: ['./inline-event.component.scss'],
    standalone: false
})
export class InlineEventComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

  @Input() eventForm: UntypedFormGroup
  @Input() eventType: string
  @Input() editMode: boolean
  skipFetch: boolean = true

}
