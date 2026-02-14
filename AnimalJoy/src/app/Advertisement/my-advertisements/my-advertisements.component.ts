import { Component, OnInit } from '@angular/core';
import {AdvertisementsService} from "../../shared/services/Advertisements_Services/advertisements-services.service";
import {GetUserService} from "../../shared/services/User_Services/get-user.service";
import {Location} from '@angular/common';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import {AuthService} from "../../shared/services/auth.service";

@Component({
  selector: 'app-my-advertisements',
  templateUrl: './my-advertisements.component.html',
  styleUrls: ['./my-advertisements.component.scss']
})
export class MyAdvertisementsComponent implements OnInit {

  advertisements: any = [];
  advertisement : any
  userId !: number;
  totalCount !: number;
  pageSize !: number;

  constructor(
    private advertisementsService : AdvertisementsService,
    private getUserData : GetUserService,
    private location : Location,
    private router : Router,
    private authServices : AuthService
  ) { }

  ngOnInit(): void {

    if(!this.authServices.isLoggedIn){
      this.router.navigate(['/login']);
    }

    this.getUserAdvertisements(1);
  }

  goBack(){
    this.location.back();
  }

  getUserAdvertisements(currentPage : number){
    this.advertisementsService.GetUserAdvertisements(currentPage).subscribe( data => {
      this.advertisements = data.data;
      this.totalCount = data.totalCount;
      this.pageSize = data.pageSize
    });
  }

  DeleteAdvertisement(adId:number){
    Swal.fire({
      title: 'Apagar anúncio',
      text: 'Deseja apagar o anúncio?',
      icon: 'question',
      confirmButtonText: 'Confirmar',
      cancelButtonText : 'Cancelar',
      showCancelButton: true
    }).then( r => {
      if(r.isConfirmed){
        this.advertisementsService.DeleteAdvertisement(adId).subscribe();
        window.location.reload();
      }
      else{
        r.dismiss
      }
    });
  };
}
