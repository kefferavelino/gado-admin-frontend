import { Component, OnInit, ViewChild } from '@angular/core';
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
export class ProfileComponent implements OnInit {

  user: User
  selectedFile: any

  //initialize forms
  userForm = new FormGroup({
    uid: new FormControl(undefined, Validators.required),
    displayName: new FormControl(undefined, Validators.required),
    email: new FormControl(undefined, Validators.required),
    photoURL: new FormControl(undefined),
    role: new FormControl(undefined, Validators.required),
  })

  @ViewChild('uploadModal', {static: false}) uploadModal: ModalComponent

  constructor(private router: Router,
              private userService: UserService) { }

  ngOnInit() {
    this.userService.user.subscribe(user => {
      this.user = user
      this.userForm.setValue(user)
    })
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

  onFileSelected(event) {
    this.selectedFile = event.target.files[0];
    console.log(this.selectedFile)
    this.userService.updateProfilePicture(this.user, this.selectedFile)
  }

}
