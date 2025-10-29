import { Component, OnInit, Input, forwardRef } from '@angular/core';
import { Router } from '@angular/router'
import { ControlValueAccessor, NG_VALUE_ACCESSOR  } from '@angular/forms';

import * as dayjs from 'dayjs';

@Component({
    selector: 'gadm-form-field-date',
    templateUrl: './form-field-date.component.html',
    styleUrls: ['./form-field-date.component.scss'],
    providers: [
        {
            provide: NG_VALUE_ACCESSOR,
            useExisting: forwardRef(() => FormFieldDateComponent),
            multi: true
        }
    ],
    standalone: false
})
export class FormFieldDateComponent implements ControlValueAccessor, OnInit {

  @Input() placeholder: string
  @Input() readonly: any

  onChange: any = (_: any) => {}
  onTouch: any = () => {}
  val: any = this.value // this is the updated value that the class accesses

  constructor(public router: Router) { }

  ngOnInit(){
  }

  get value() {
    return this.val
  }

  set value(val: any) {  // this value is updated by programmatic changes
    if(val !== undefined && this.val !== val){
      this.val = val
      this.onChange(dayjs(val).format('YYYY-MM-DD'))
      this.onTouch(dayjs(val).format('YYYY-MM-DD'))
    }
  }

  // this method sets the value programmatically
  writeValue(value: any){
    this.value = value
  }
  // upon UI element value changes, this method gets triggered
  registerOnChange(fn: any){
    this.onChange = fn
  }
  // upon touching the element, this method gets triggered
  registerOnTouched(fn: any){
    this.onTouch = fn
  }

}
