import { Component} from '@angular/core';
import { BaseEventDetailComponent } from '../base-event-detail.component'

@Component({
  selector: 'gadm-death-detail',
  templateUrl: './death-detail.component.html',
  styleUrls: ['./death-detail.component.scss']
})
export class DeathDetailComponent extends BaseEventDetailComponent {

  curCollection = 'deaths'

}
