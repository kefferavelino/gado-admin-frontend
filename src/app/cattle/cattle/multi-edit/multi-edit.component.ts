import { Component, OnInit, Input } from '@angular/core';

@Component({
  selector: 'gadm-multi-edit',
  templateUrl: './multi-edit.component.html',
  styleUrls: ['./multi-edit.component.scss']
})
export class MultiEditComponent implements OnInit {

  @Input() selection: any

  constructor() { }



  ngOnInit() {
    //console.log(this.selection)
  }

}
