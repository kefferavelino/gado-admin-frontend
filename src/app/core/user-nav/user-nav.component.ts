import { Component, OnInit, Input } from '@angular/core';
import { userFake } from './user-fake'

import { AuthService } from '../../auth/auth.service'

@Component({
  selector: 'gadm-user-nav',
  templateUrl: './user-nav.component.html',
  styleUrls: ['./user-nav.component.scss']
})
export class UserNavComponent implements OnInit {

  @Input() currentUser = null;

  constructor(private authService: AuthService) { }

  ngOnInit() {
    this.currentUser = userFake
  }

  logout(){
    this.authService.logout()
  }

}
