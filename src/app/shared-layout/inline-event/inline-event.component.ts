import { Component, OnInit, Input } from '@angular/core';
import { FormGroup } from '@angular/forms';


@Component({
  selector: 'gadm-inline-event',
  templateUrl: './inline-event.component.html',
  styleUrls: ['./inline-event.component.scss']
})
export class InlineEventComponent implements OnInit {

  constructor() { }

  ngOnInit(): void {
  }

  @Input() eventForm: FormGroup
  @Input() eventType: string
  @Input() editMode: boolean
  skipFetch: boolean = true

}
