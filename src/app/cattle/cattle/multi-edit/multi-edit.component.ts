import { Component, OnInit, OnChanges, OnDestroy, Input, Output, EventEmitter } from '@angular/core';
import { UntypedFormControl, UntypedFormGroup, UntypedFormArray, Validators } from '@angular/forms';
import { take } from 'rxjs/operators'

import { CattleService } from '../../cattle.service'
import { MessagingService } from 'src/app/core/services/messaging.service'
import { Animal } from 'src/app/core/models/animal.model'


@Component({
    selector: 'gadm-multi-edit',
    templateUrl: './multi-edit.component.html',
    styleUrls: ['./multi-edit.component.scss'],
    standalone: false
})
export class MultiEditComponent implements OnInit, OnChanges, OnDestroy {

  @Input() selection: any[]
  @Output() closeModal = new EventEmitter<any>()
  animalList: 'cattle'|'sires' = 'cattle'

  cattleForm = new UntypedFormGroup({
    cattle:   new UntypedFormArray([])
  })

  constructor(private message: MessagingService,
              private cattleService: CattleService) { }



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
    this.selection?.forEach(() => this.addAnimal())
    this.cattle.patchValue(this.selection)
  }


  save(): void {
    this.cattleService.patchMultipleCattle(this.animalList, this.cattle.value).forEach(
      animal$ => {
        animal$.pipe(take(1)).subscribe({
          next: (res: Animal) => {this.message.success(`${res.name} atualizado com sucesso`, 'Boa!')},
          error: (err: any) => {this.message.error(`Erro: ${err.error?.message}`,'Deu cagada')}
        })
      }
    )
    this.closeModal.emit()
  }

  exit(){
    this.closeModal.emit()
  }

  get cattle() {
    return this.cattleForm.get('cattle') as UntypedFormArray;
  }

  addAnimal(){
    this.cattle.push( new UntypedFormGroup({
      _id: new UntypedFormControl(undefined, Validators.required),
      handlingId: new UntypedFormControl(undefined, Validators.required),
      name: new UntypedFormControl('', Validators.required),
      sex: new UntypedFormControl(undefined, Validators.required),
      breed: new UntypedFormControl(undefined, Validators.required),
      class: new UntypedFormControl(),
      lot: new UntypedFormControl(),
      })
    )}

  delAnimal(index: number){
    this.cattle.removeAt(index)
  }

}
