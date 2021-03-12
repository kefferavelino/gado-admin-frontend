import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router'
import { FormControl, FormGroup, FormArray, Validators } from '@angular/forms';
import { take } from 'rxjs/operators'

import { AddMultipleService } from 'src/app/cattle/add-multiple/add-multiple.service';
import { MessagingService } from 'src/app/core/services/messaging.service'
import { Animal } from 'src/app/core/models/animal.model'

import * as moment from 'moment'

@Component({
  selector: 'gadm-add-multiple',
  templateUrl: './add-multiple.component.html',
  styleUrls: ['./add-multiple.component.scss']
})
export class AddMultipleComponent implements OnInit {

  animalForm = new FormGroup({
    handlingId: new FormControl(undefined, Validators.required),
    name: new FormControl('', Validators.required),
    sex: new FormControl('M', Validators.required),
    breed: new FormControl('NE', Validators.required),
    birth: new FormControl(moment().format('YYYY-MM-DD'), Validators.required),
  })

  dateForm = new FormControl(moment().format('YYYY-MM-DD'), Validators.required);

  cattleForm = new FormGroup({
    cattle:   new FormArray([
        this.createAnimal()
      ])
  })


  constructor(private router: Router,
              private message: MessagingService,
              private addMultipleService: AddMultipleService) { }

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

    this.addMultipleService.addMultipleCattle(this.cattle.value, this.dateForm.value).forEach(
      animal$ => {
        animal$.pipe(take(1)).subscribe(
          (res: Animal) => {this.message.success(`${res.name} atualizado com sucesso`, 'Boa!')},
          (err: any) => {this.message.error(`Erro: ${err.error?.message}`,'Deu cagada')}
        )
      }
    )
  }

  get cattle() {
    return this.cattleForm?.get('cattle') as FormArray;
  }

  createAnimal(): FormGroup {
    const lastAnimal = this.cattle?.value?.slice(-1).pop()
    console.log(lastAnimal)
    return new FormGroup({
        handlingId: new FormControl(undefined, Validators.required),
        name: new FormControl('', Validators.required),
        sex: new FormControl(lastAnimal?.sex || 'M', Validators.required),
        breed: new FormControl(lastAnimal?.breed || 'NE', Validators.required),
        birth: new FormControl(lastAnimal?.birth || moment().format('YYYY-MM-DD'), Validators.required),
      })
  }

  addAnimal(){
    const lastAnimal = this.cattle.value.slice(-1).pop()
    this.cattle.push(this.createAnimal())
  }

  delAnimal(index: number){
    this.cattle.removeAt(index)
  }

}
