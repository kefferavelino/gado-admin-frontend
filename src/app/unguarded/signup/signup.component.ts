import { Component } from '@angular/core';
import { UntypedFormControl, UntypedFormGroup, Validators } from '@angular/forms';
import { AuthService } from '../../core/auth.service';

@Component({
    selector: 'gadm-signup',
    templateUrl: './signup.component.html',
    styleUrls: ['./signup.component.scss'],
    standalone: false
})
export class SignupComponent {

  constructor(private authService: AuthService) {}

    ngOnInit() {
  }

  public signupForm: UntypedFormGroup = new UntypedFormGroup({
    name: new UntypedFormControl('', [Validators.required, Validators.minLength(2)]),
    email: new UntypedFormControl('', [Validators.required, Validators.email]),
    password: new UntypedFormControl('', [Validators.required, Validators.minLength(6)]),
    confirmPassword: new UntypedFormControl('', [Validators.required]),
    propertyName: new UntypedFormControl('', [Validators.required, Validators.minLength(2)]),
    propertyBrand: new UntypedFormControl('', [Validators.required, Validators.minLength(1)])
  }, { validators: SignupComponent.passwordsMatch });

  static passwordsMatch(group: UntypedFormGroup) {
    const pass = group.get('password')?.value;
    const confirm = group.get('confirmPassword')?.value;
    return pass === confirm ? null : { passwordsMismatch: true };
  }

  public register(): void {
    console.log('Registering user...', this.signupForm);
    if (this.signupForm.invalid) {
      console.log('Errors in forms...', this.signupForm.errors);
      this.signupForm.markAllAsTouched();
      return;
    }
    const { name, email, password, propertyName, propertyBrand } = this.signupForm.value;
    this.authService.register(email, password, name, propertyName, propertyBrand);
  }
}
