import { Component, OnInit, OnDestroy, ViewChild } from '@angular/core';
import { Subscription, BehaviorSubject } from 'rxjs'
import { Router } from '@angular/router'
import { FormControl, FormGroup, Validators } from '@angular/forms';

import { UserService } from '../../core/services/user.service'
import { ModalComponent } from 'src/app/shared/modal/modal.component'

import { User } from 'src/app/core/models/user.model'

@Component({
  selector: 'gadm-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.scss']
})
export class ProfileComponent implements OnInit, OnDestroy {

  user: User
  user$: BehaviorSubject<User>
  profileImagesURL: string[]
  updateSubscription: Subscription
  userSubscription: Subscription

  //initialize forms
  userForm = new FormGroup({
    uid: new FormControl(undefined, Validators.required),
    displayName: new FormControl(undefined, Validators.required),
    email: new FormControl(undefined, Validators.required),
    photoURL: new FormControl(undefined),
    role: new FormControl(undefined, Validators.required),
    properties: new FormControl(undefined)
  })

  @ViewChild('uploadModal', {static: false}) uploadModal: ModalComponent

  constructor(private router: Router,
              private userService: UserService) { }

  ngOnInit() {
    this.user = this.userService.user
    this.user$ = this.userService.user$
    this.userSubscription = this.user$.subscribe(
      user => this.userForm.setValue(user)
    )

  }

  ngOnDestroy(){
    this.updateSubscription?.unsubscribe()
    this.userSubscription?.unsubscribe()
  }



  callFByName(functionName: string){
    this[functionName]()
  }

  refresh(){
    console.log('REFRESH')
    this.userService.getAllPictures(this.user.uid)
  }

  save(){
    this.userService.updateUser(this.userForm.value)
  }

  exit(){
    this.router.navigate(['/dashboard/dashboard'])
  }

  editPicture(){
    console.log('EDIT PICTURE')
    this.uploadModal.show()
  }

  deleteImage(event){

  }
  uploadImage(event){
    this.updateSubscription = this.userService.updateProfilePicture(this.user, event).subscribe(
      ret => {
        this.ngOnInit()
      }
    )
  }
}
