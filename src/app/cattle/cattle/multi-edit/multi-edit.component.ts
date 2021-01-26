import { Component, OnInit, OnChanges, OnDestroy, Input, Output, EventEmitter } from '@angular/core';
import { Router } from '@angular/router'
import { FormControl, FormGroup, FormArray, Validators } from '@angular/forms';
import { take } from 'rxjs/operators'

import { AddMultipleService } from 'src/app/cattle/add-multiple/add-multiple.service'
import { MessagingService } from 'src/app/core/services/messaging.service'
import { Animal } from 'src/app/core/models/animal.model'


@Component({
  selector: 'gadm-multi-edit',
  templateUrl: './multi-edit.component.html',
  styleUrls: ['./multi-edit.component.scss']
})
export class MultiEditComponent implements OnInit, OnChanges, OnDestroy {

  @Input() selection: any[]
  @Output() closeModal = new EventEmitter<any>()

  cattleForm = new FormGroup({
    cattle:   new FormArray([])
  })

  constructor(private router: Router,
    private message: MessagingService,
    private addMultipleService: AddMultipleService) { }



  ngOnInit() {
    //this.refresh()
  }

  ngOnChanges(){
    this.refresh()
  }

  ngOnDestroy(){

  }

  callFByName(functionName: string){
    this[functionName]()
  }

  refresh(){
    this.cattle.clear()
    this.selection?.forEach(item => this.addAnimal())
    this.cattle.patchValue(this.selection)
  }


  save(): void {
    this.addMultipleService.patchMultipleCattle(this.cattle.value).forEach(
      animal$ => {
        animal$.pipe(take(1)).subscribe(
          (res: Animal) => {this.message.success(`${res.name} atualizado com sucesso`, 'Boa!')},
          (err: any) => {this.message.error(`Erro: ${err.error?.message}`,'Deu cagada')}
        )
      }
    )
    this.closeModal.emit()
  }

  exit(){
    this.closeModal.emit()
  }

  get cattle() {
    return this.cattleForm.get('cattle') as FormArray;
  }

  addAnimal(){
    this.cattle.push( new FormGroup({
      _id: new FormControl(undefined, Validators.required),
      handlingId: new FormControl(undefined, Validators.required),
      name: new FormControl('', Validators.required),
      sex: new FormControl(undefined, Validators.required),
      breed: new FormControl(undefined, Validators.required),
      class: new FormControl(),
      lot: new FormControl(),
      })
    )}

  delAnimal(index: number){
    this.cattle.removeAt(index)
  }

}
