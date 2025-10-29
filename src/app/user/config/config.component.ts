import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router'

import { UserService } from '../../core/services/user.service'

@Component({
    selector: 'gadm-config',
    templateUrl: './config.component.html',
    styleUrls: ['./config.component.scss'],
    standalone: false
})
export class ConfigComponent implements OnInit {

  constructor(private router: Router,
              private userService: UserService) { }

  ngOnInit() {
  }

  callFByName(functionName: string){
    this[functionName]()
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
