import { Component, OnInit } from '@angular/core';
import { Auth } from '@angular/fire/auth';
import { MessageService } from 'primeng/api';
import { AuthService } from 'src/app/shared/services/auth.service';

@Component({
  selector: 'app-login-page',
  templateUrl: './login-page.component.html',
  styleUrls: ['./login-page.component.scss']
})
export class LoginPageComponent implements OnInit {

  value2!: string;

  constructor(
    private authService: AuthService,
    private messageService : MessageService
  ) { }

  ngOnInit(): void {
  }

  SignIn(email:string, password: string) {
    this.authService.SignIn(email, password)
    .catch((error) =>{
      if(email == "" || password == ""){
        this.messageService.add({ key:'Toast', severity:'error', summary:'Falta de dados', detail:'Por favor insira os dados que faltam nos campos abaixo.'});
      }
      else if(error.code == "auth/invalid-email"){
        this.messageService.add({ key:'Toast', severity:'error', summary:'Erro', detail:'Tente novamente.'});
      }
      else if(error.code == "auth/user-not-found"){
        this.messageService.add({ key:'Toast', severity:'error', summary:'E-mail não cadastrado', detail:'Por favor cadastre-se para aceder.'});
      }
      else if(error.code == "auth/wrong-password"){
        this.messageService.add({ key:'Toast', severity:'error', summary:'', detail:'O e-mail ou password estão incorretos.'});
      }
    });
  }

}
