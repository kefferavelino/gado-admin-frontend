import { Component, OnInit } from '@angular/core';
import { FormGroup, FormControl } from '@angular/forms'

import { AuthService } from '../../core/auth.service'
import { VERSION } from 'src/environments/version';

@Component({
  selector: 'gadm-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {

  constructor(private authService: AuthService) { }

  public version: string = VERSION.version

  public loginForm: FormGroup = new FormGroup({
    'email': new FormControl(null),
    'password': new FormControl(null),
  })

  ngOnInit() {
  }

  public auth(): void{
    this.authService.login(
      this.loginForm.value.email,
      this.loginForm.value.password
    )
  }

}
