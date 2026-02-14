import { Component, OnInit } from '@angular/core';
import {AuthService} from "../../shared/services/auth.service";
import {MessageService} from "primeng/api";
import { Router } from '@angular/router';
import {
  AbstractControl,
  FormBuilder,
  FormGroup,
  ValidationErrors, ValidatorFn,
  Validators
} from "@angular/forms";
import {CreateUserService} from "../../shared/services/create-user.service";
import {CreateUser} from "../../Models/create-user";

@Component({
  selector: 'app-register-page',
  templateUrl: './register-page.component.html',
  styleUrls: ['./register-page.component.scss']
})
export class RegisterPageComponent implements OnInit {

  register!: FormGroup;

  constructor(
    private authService: AuthService,
    private messageService : MessageService,
    private router : Router,
    private forms : FormBuilder,
    private createUser : CreateUserService
  ) { }

  ngOnInit(): void {
    this.register = this.forms.group({
      name: ['',[Validators.required, Validators.maxLength(50)]],
      email: ['',[Validators.required, Validators.email]],
      password : ['',[Validators.required, passwordValidator('confirmPassword', true), Validators.minLength(6)]],
      confirmPassword: ['', [Validators.required, passwordValidator('password')]]
    });
  }

  SignUp(){
    this.authService.SignUp(this.email?.value, this.password?.value)
      .then(user => {
        if(user){
          const user_create : CreateUser = {
            firebaseUid: user?.uid,
            name: this.name?.value,
            email: this.email?.value
          }
          this.createUser.CreateUser(user_create).subscribe(() =>{
            this.messageService.add({ key:'Toast', severity:'info', summary: 'E-mail de verificação', detail: 'Foi-lhe enviado um e-mail de verificação para ativar sua conta.'});
            this.router.navigate(['/login']);
          });
        }
      })
      .catch(error => {
        if(error.code == 'auth/email-already-in-use'){
          this.messageService.add({ key:'Toast', severity:'error', summary:'E-mail já em uso', detail:'O e-mail inserido encontra-se em uso'});
        }
      });
  };

  get email(){
    return this.register.get('email');
  };
  get name() {
    return this.register.get('name');
  }
  get password(){
    return this.register.get('password');
  };
  get confirmPassword(){
    return this.register.get('confirmPassword');
  };

}

export function passwordValidator(
  matchTo: string,
  reverse?: boolean
): ValidatorFn {
  return (control: AbstractControl):
    ValidationErrors | null => {
    if (control.parent && reverse) {
      const c = (control.parent?.controls as any)[matchTo] as AbstractControl;
      if (c) {
        c.updateValueAndValidity();
      }
      return null;
    }
    return !!control.parent &&
    !!control.parent.value &&
    control.value ===
    (control.parent?.controls as any)[matchTo].value
      ? null
      : { matching: true };
  }}
