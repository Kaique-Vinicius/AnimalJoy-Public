import { NgModule } from '@angular/core';
import {FormsModule, ReactiveFormsModule} from '@angular/forms';

import { AppRoutingModule } from '../app-routing.module';
import {InputTextModule} from 'primeng/inputtext';
import { LoginPageComponent } from './login-page/login-page.component';
import {ButtonModule} from 'primeng/button';
import {CheckboxModule} from 'primeng/checkbox';
import { RegisterPageComponent } from './register-page/register-page.component';
import { ForgotPasswordPageComponent } from './forgot-password-page/forgot-password-page.component';
import {MessageService} from "primeng/api";
import {CommonModule} from "@angular/common";

@NgModule({
  declarations: [
    LoginPageComponent,
    RegisterPageComponent,
    ForgotPasswordPageComponent
  ],
  imports: [
    CommonModule,
    AppRoutingModule,
    InputTextModule,
    FormsModule,
    ButtonModule,
    CheckboxModule,
    ReactiveFormsModule
  ],
  exports:[
    LoginPageComponent,
    RegisterPageComponent,
    ForgotPasswordPageComponent
  ],
  providers: [
    MessageService
  ],
  bootstrap: []
})
export class AuthenticationModule { }
