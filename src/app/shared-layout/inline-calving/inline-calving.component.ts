import { Component, ViewChild } from '@angular/core';
import { CalvingDetailComponent } from 'src/app/events/calving-detail/calving-detail.component';
import { ModalComponent } from 'src/app/shared/modal/modal.component'

@Component({
    selector: 'gadm-inline-calving',
    templateUrl: './inline-calving.component.html',
    styleUrls: ['./inline-calving.component.scss'],
    standalone: false
})
export class InlineCalvingComponent extends CalvingDetailComponent {
  @ViewChild('mountModal', {static: false}) mountModal: ModalComponent
  skipFetch: boolean = true

}
