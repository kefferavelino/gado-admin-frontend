import { Component, Input } from '@angular/core';
import { UntypedFormGroup } from '@angular/forms';

import { MountDetailComponent } from '../../mount-detail/mount-detail.component'


@Component({
    selector: 'gadm-mount-detail-inline',
    templateUrl: './mount-detail-inline.component.html',
    styleUrls: ['./mount-detail-inline.component.scss'],
    standalone: false
})
export class MountDetailInlineComponent extends MountDetailComponent {

  @Input() eventForm: UntypedFormGroup
  skipFetch: boolean = true
  currentID = 'new'

}
