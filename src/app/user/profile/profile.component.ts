import { Component, OnInit, OnDestroy, ViewChild } from '@angular/core';
import { Subscription } from 'rxjs'
import { take } from 'rxjs/operators'
import { Router } from '@angular/router'
import { FormControl, FormGroup, Validators } from '@angular/forms';

import { Ng2ImgMaxService } from 'ng2-img-max'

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
  profileImagesURL: string[]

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
              private userService: UserService,
              private ng2ImgMaxService: Ng2ImgMaxService) { }

  ngOnInit() {
    this.user = this.userService.user
    this.profileImagesURL = [this.user?.photoURL] || ['assets/img/User.png']
    this.userForm.setValue(this.user)
  }

  ngOnDestroy(){
    this.updateSubscription?.unsubscribe()
  }

  updateSubscription: Subscription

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

  // onFileSelected(event) {
  //   this.updateSubscription = this.ng2ImgMaxService.resizeImage(event.target.files[0], 300, 300).pipe(take(1)).subscribe(
  //     resizedImage => this.userService.updateProfilePicture(this.user, resizedImage)
  //   )
  // }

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
