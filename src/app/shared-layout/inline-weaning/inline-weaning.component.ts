import { Component } from '@angular/core';
import { WeaningDetailComponent } from 'src/app/events/weaning-detail/weaning-detail.component';

@Component({
    selector: 'gadm-inline-weaning',
    templateUrl: './inline-weaning.component.html',
    styleUrls: ['./inline-weaning.component.scss'],
    standalone: false
})
export class InlineWeaningComponent extends WeaningDetailComponent {
  skipFetch: boolean = true
}
