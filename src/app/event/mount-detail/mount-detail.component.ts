import { Component} from '@angular/core';
import { BaseEventDetailComponent } from '../base-event-detail.component'

@Component({
  selector: 'gadm-mount-detail',
  templateUrl: './mount-detail.component.html',
  styleUrls: ['./mount-detail.component.scss']
})

export class MountDetailComponent extends BaseEventDetailComponent{

  curCollection = 'mounts'

}
