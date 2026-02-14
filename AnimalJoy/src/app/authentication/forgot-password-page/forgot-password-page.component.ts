import { Component, OnInit } from '@angular/core';
import { AuthService } from 'src/app/shared/services/auth.service';
import { MessageService } from 'primeng/api';
import { Router } from '@angular/router';

@Component({
  selector: 'app-forgot-password-page',
  templateUrl: './forgot-password-page.component.html',
  styleUrls: ['./forgot-password-page.component.scss']
})
export class ForgotPasswordPageComponent implements OnInit {

  constructor(
    private authService : AuthService,
    private messageService : MessageService,
    private router : Router
  ) { }

  ngOnInit(): void {
  }

  ResetPassword(email:string){
    if(email == ''){
      this.messageService.add({ key:'Toast', severity:'error', summary:'Falta de dados', detail:'Introduza seu E-mail'});
    }
    else{
      this.authService.ForgotPassword(email)
        .then(() => {
          this.messageService.add({ key:'Toast', severity:'info', summary:'Email', detail:'Enviamos um e-mail para sua inbox.'});
        })
        .catch(() => {
          this.messageService.add({ key:'Toast', severity:'error', summary:'Erro', detail:'Ocorreu um erro ao enviar o e-mail'});
        })
    }
  }

}
