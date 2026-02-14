import { Component, OnInit } from '@angular/core';
import {MenuItem} from 'primeng/api';
import { AuthService } from 'src/app/shared/services/auth.service';
import {Router} from "@angular/router";
import {GetUserService} from "../services/User_Services/get-user.service";

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent implements OnInit {

  userName : any;
  ImgSrc : string = '../../../assets/usericon.png';

  constructor(
   public authService: AuthService,
   public router: Router,
   public getUser : GetUserService
  ) { }

  items!: MenuItem[];

  items2!: MenuItem[];

  ngOnInit(): void {

    this.items = [
      {
        label:'Adoção',
        icon:'pi pi-fw pi-heart',
        command: () => {this.router.navigate(['/adoption'])}
      },
      {
        label: 'Compra',
        icon: 'pi pi-fw \n' +
          'pi-money-bill',
        command: () => {this.router.navigate(['/buy'])}
      },
      {
        label:'Animais perdidos',
        icon:'pi pi-fw pi-envelope',
        command: () => {this.router.navigate(['/missing-animals'])}
      },
      {
        label:'Eventos',
        icon:'pi pi-fw pi-calendar',
        items: [
          {
            label: 'Visualizar eventos',
            icon: 'pi pi-fw pi-calendar',
            command: () => {this.router.navigate(['/events'])}
          },
          {
            label: 'Criar evento',
            icon: 'pi pi-fw pi-plus',
            command: () => {this.router.navigate(['/create-new-event'])}
          }
        ]
      }
    ];

    this.items2 = [
      {
        label:'Perfil',
        icon:'pi pi-fw pi-user',
        command: ()=>{this.router.navigate(['/user-page'])}
      },
      {
        separator:true
      },
      {
        label:'Meus anúncios',
        icon:'pi pi-fw pi-briefcase',
        command: ()=>{this.router.navigate(['/my-advertisements'])}
      },
      {
        label:'Meus eventos',
        icon:'pi pi-fw pi-calendar',
        command: ()=>{this.router.navigate(['/my-events'])}
      },
      {
        separator:true
      },
      {
        label:'Favoritos',
        icon:'pi pi-fw pi-heart',
        command: () => {this.router.navigate(['/favorites'])}
      },
      {
        separator:true
      },
      {
        separator:true
      },
      {
        label:'Sair',
        icon:'pi pi-fw pi-power-off',
        command:()=>{this.authService.SignOut()}
      }
    ];

    this.getUser.getUser().subscribe(data => {
      this.userName = data?.userName;
      this.ImgSrc = data?.userImgUrl;
    })

  }
}
