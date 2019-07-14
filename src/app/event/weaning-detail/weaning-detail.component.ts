import { Component} from '@angular/core';
import { BaseEventDetailComponent } from '../base-event-detail.component'

@Component({
  selector: 'gadm-weaning-detail',
  templateUrl: './weaning-detail.component.html',
  styleUrls: ['./weaning-detail.component.scss']
})
export class WeaningDetailComponent extends BaseEventDetailComponent {

  curCollection = 'weanings'

}
