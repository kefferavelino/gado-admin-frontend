import { Component} from '@angular/core';
import { BaseEventDetailComponent } from '../base-event-detail.component'

@Component({
  selector: 'gadm-calving-detail',
  templateUrl: './calving-detail.component.html',
  styleUrls: ['./calving-detail.component.scss']
})
export class CalvingDetailComponent extends BaseEventDetailComponent {

  curCollection= 'calvings'

}
