import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router'

import { UserService } from '../../core/services/user.service'

import { User } from 'src/app/core/models/user.model'

@Component({
  selector: 'gadm-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.scss']
})
export class ProfileComponent implements OnInit {

  user: User
  
  constructor(private router: Router,
              private userService: UserService) { }

  ngOnInit() {
    this.userService.user.subscribe(user => this.user = user)
  }

  refresh(){
    console.log('REFRESH')
  }

  save(){
    console.log('SAVE')
  }

  exit(){
    this.router.navigate(['/dashboard/dashboard'])
  }

}
