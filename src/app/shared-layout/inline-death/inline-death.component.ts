import { Component } from '@angular/core';
import { DeathDetailComponent } from 'src/app/events/death-detail/death-detail.component';

@Component({
  selector: 'gadm-inline-death',
  templateUrl: './inline-death.component.html',
  styleUrls: ['./inline-death.component.scss']
})
export class InlineDeathComponent extends DeathDetailComponent {
  skipFetch: boolean = true
}
