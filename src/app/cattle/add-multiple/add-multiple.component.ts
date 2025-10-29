import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router'
import { UntypedFormControl, UntypedFormGroup, UntypedFormArray, Validators } from '@angular/forms';

import { CattleService } from '../cattle.service'
import { MessagingService } from 'src/app/core/services/messaging.service'

import * as dayjs from 'dayjs'

@Component({
    selector: 'gadm-add-multiple',
    templateUrl: './add-multiple.component.html',
    styleUrls: ['./add-multiple.component.scss'],
    standalone: false
})
export class AddMultipleComponent implements OnInit {

  animalForm = new UntypedFormGroup({
    handlingId: new UntypedFormControl(undefined, Validators.required),
    name: new UntypedFormControl('', Validators.required),
    sex: new UntypedFormControl('M', Validators.required),
    breed: new UntypedFormControl('NE', Validators.required),
    birth: new UntypedFormControl(dayjs().format('YYYY-MM-DD'), Validators.required),
  })

  dateForm = new UntypedFormControl(dayjs().format('YYYY-MM-DD'), Validators.required);

  cattleForm = new UntypedFormGroup({
    cattle:   new UntypedFormArray([
        this.createAnimal()
      ])
  })

  animalList: 'cattle'|'sires' = 'cattle'


  constructor(private router: Router,
              private message: MessagingService,
              private cattleService: CattleService) { }

  ngOnInit(): void {
  }

  ngOnDestroy(){
  }

  callFByName(functionName: string){
    this[functionName]()
  }

  exit(): void{
    this.router.navigate(['/cattle/active'])
  }

  refresh(): void{
    this.cattleForm.reset()
  }

  save(): void {
    const saveFn = this.cattleService.createMultipleCattle(this.animalList, this.cattle.value, this.dateForm.value)
    this.message.feedbackAction(saveFn, 'cattle', 'save')
  }

  get cattle() {
    return this.cattleForm?.get('cattle') as UntypedFormArray;
  }

  createAnimal(): UntypedFormGroup {
    const lastAnimal = this.cattle?.value?.slice(-1).pop()
    return new UntypedFormGroup({
        handlingId: new UntypedFormControl(undefined, Validators.required),
        name: new UntypedFormControl('', Validators.required),
        sex: new UntypedFormControl(lastAnimal?.sex || 'M', Validators.required),
        breed: new UntypedFormControl(lastAnimal?.breed || 'NE', Validators.required),
        birth: new UntypedFormControl(lastAnimal?.birth || dayjs().format('YYYY-MM-DD'), Validators.required),
      })
  }

  addAnimal(){
    //const lastAnimal = this.cattle.value.slice(-1).pop()
    this.cattle.push(this.createAnimal())
  }

  delAnimal(index: number){
    this.cattle.removeAt(index)
  }
}
