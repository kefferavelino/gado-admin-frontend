import { Component } from '@angular/core';

import { MountDetailComponent } from 'src/app/events/mount-detail/mount-detail.component'

@Component({
    selector: 'gadm-inline-mount',
    templateUrl: './inline-mount.component.html',
    styleUrls: ['./inline-mount.component.scss'],
    standalone: false
})
export class InlineMountComponent extends MountDetailComponent {
  skipFetch: boolean = true
}
