import { Component, OnInit, OnDestroy, ViewChild } from '@angular/core';
import { Subscription, Observable, from } from 'rxjs'
import { take } from 'rxjs/operators'
import { Router } from '@angular/router'
import { UntypedFormControl, UntypedFormGroup, Validators } from '@angular/forms';

import { UserService } from '../../core/services/user.service'
import { FarmService } from '../../core/services/farm.service'
import { MessagingService } from 'src/app/core/services/messaging.service'

import { ModalComponent } from 'src/app/shared/modal/modal.component'

import { User } from 'src/app/core/models/user.model'
import { Farm } from 'src/app/core/models/farm.model'

@Component({
    selector: 'gadm-profile',
    templateUrl: './profile.component.html',
    styleUrls: ['./profile.component.scss'],
    standalone: false
})
export class ProfileComponent implements OnInit, OnDestroy {

  user: User
  user$: Observable<User | null>
  activeFarm$: Observable<Farm | null>
  profileImagesURL: string[]
  updateSubscription: Subscription
  userSubscription: Subscription
  farmSubscription: Subscription
  userUpdateSubscription: Subscription
  farmUpdateSubscription: Subscription

  //initialize forms
  userForm = new UntypedFormGroup({
    uid: new UntypedFormControl(undefined, Validators.required),
    displayName: new UntypedFormControl(undefined, Validators.required),
    email: new UntypedFormControl(undefined, Validators.required),
    photoURL: new UntypedFormControl(undefined),
    role: new UntypedFormControl(undefined, Validators.required),
    properties: new UntypedFormControl(undefined)
  })

  farmForm = new UntypedFormGroup({
    uid: new UntypedFormControl(undefined, Validators.required),
    name: new UntypedFormControl(undefined, Validators.required),
    brand: new UntypedFormControl(undefined, Validators.required),

  })

  @ViewChild('uploadModal', {static: false}) uploadModal: ModalComponent

  constructor(private router: Router,
              private userService: UserService,
              private farmService: FarmService,
              private message: MessagingService,) { }

  ngOnInit() {
    this.ngOnDestroy()

    this.user = this.userService.user
    this.user$ = this.userService.user$
    this.activeFarm$ = this.farmService.activeFarm$
    this.userSubscription = this.user$.subscribe(user => {
      if (user) { this.userForm.setValue(user) }
    })
    this.farmSubscription = this.activeFarm$.subscribe(farm => {
      if (farm) { this.farmForm.setValue(farm) }
    })
  }

  ngOnDestroy(){
    this.updateSubscription?.unsubscribe()
    this.userSubscription?.unsubscribe()
    this.farmSubscription?.unsubscribe()
    this.userUpdateSubscription?.unsubscribe()
    this.farmUpdateSubscription?.unsubscribe()
  }



  callFByName(functionName: string){
    this[functionName]()
  }

  refresh(){
    this.ngOnInit()
    //this.userService.getAllPictures(this.user.uid)
  }

  save(){
    this.userUpdateSubscription = from(this.userService.updateUser(this.userForm.value)).pipe(take(1)).subscribe(
      res => {this.message.success(`Dados do Usuário atualizados!`, 'Boa!')},
      err => {this.message.error(`Erro: ${err.error?.message}`,'Deu cagada')}
    )
    this.farmUpdateSubscription = from(this.farmService.updateFarm(this.farmForm.value)).pipe(take(1)).subscribe(
      res => {this.message.success(`Dados da Fazenda atualizados!`, 'Boa!')},
      err => {this.message.error(`Erro: ${err.error?.message}`,'Deu cagada')}
    )
  }

  exit(){
    this.router.navigate(['/dashboard/dashboard'])
  }

  editPicture(){
    this.uploadModal.show()
  }

  deleteImage(event){

  }
  uploadImage(event){
    this.updateSubscription = this.userService.updateProfilePicture(this.user, event).subscribe(
      user => {
        console.log(user)
        this.ngOnInit()
        this.message.success(`Imagem do perfil atualizada!`, 'Boa!')
      },
      err => {this.message.error(`Erro: ${err.error?.message}`,'Deu cagada')}
    )
  }
}
