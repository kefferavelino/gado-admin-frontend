import { Component, OnInit } from '@angular/core';
import { UntypedFormGroup, UntypedFormControl } from '@angular/forms'

import { AuthService } from '../../core/auth.service'
import { VERSION } from 'src/environments/version';

@Component({
    selector: 'gadm-login',
    templateUrl: './login.component.html',
    styleUrls: ['./login.component.scss'],
    standalone: false
})
export class LoginComponent implements OnInit {

  constructor(private authService: AuthService) { }

  public version: string = VERSION.version

  public loginForm: UntypedFormGroup = new UntypedFormGroup({
    'email': new UntypedFormControl(null),
    'password': new UntypedFormControl(null),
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
