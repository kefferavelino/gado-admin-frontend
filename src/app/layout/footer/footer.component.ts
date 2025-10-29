import { Component, OnInit } from '@angular/core';
import { VERSION } from 'src/environments/version';

@Component({
    selector: 'gadm-footer',
    templateUrl: './footer.component.html',
    styleUrls: ['./footer.component.scss'],
    standalone: false
})
export class FooterComponent implements OnInit {

  constructor() { }

  public version: string = VERSION.version

  ngOnInit() {
  }

}
