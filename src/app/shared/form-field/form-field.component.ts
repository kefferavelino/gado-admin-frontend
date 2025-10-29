import { Component, OnInit, Input, forwardRef } from '@angular/core';
import { isObservable, of } from "rxjs";
import { Router } from '@angular/router'
import { ControlValueAccessor, NG_VALUE_ACCESSOR  } from '@angular/forms';

import { Observable } from 'rxjs';

@Component({
    selector: 'gadm-form-field',
    templateUrl: './form-field.component.html',
    styleUrls: ['./form-field.component.scss'],
    providers: [
        {
            provide: NG_VALUE_ACCESSOR,
            useExisting: forwardRef(() => FormFieldComponent),
            multi: true
        }
    ],
    standalone: false
})
export class FormFieldComponent implements ControlValueAccessor, OnInit {

  @Input() type: 'autocomplete' | 'input' | 'select' | 'textarea'
  @Input() readonly: any

  @Input() options: Observable<any[]> | any[] = []
  @Input() optDisplay: string = 'value'
  @Input() displayFn: Function = (opt: any) => opt
  @Input() placeholder: string
  @Input() rows: number = 5 //for TEXTAREA
  @Input() valueFn: Function = (opt: any) => opt

  @Input() suffixIcon: string
  @Input() suffixBtn: string
  @Input() suffixTxt: string
  @Input() suffixFn: Function = () => {}
  @Input() currency: boolean

  onChange: any = (_: any) => {}
  onTouch: any = () => {}
  val: any = this.value // this is the updated value that the class accesses

  constructor(public router: Router) { }

  ngOnInit(){
    if(!isObservable(this.options)){
      this.options = of(this.options)
    }
  }

  get value() {
    return this.val
  }

  set value(val: any) {  // this value is updated by programmatic changes
    if(val !== undefined && this.val !== val){
      this.val = val
      this.onChange(val)
      this.onTouch(val)
    }
  }

  suffixFnFinal(value: any){
    event.stopPropagation();
    this.suffixFn(value)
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
