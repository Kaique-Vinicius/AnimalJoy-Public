import { Component, OnInit } from '@angular/core';
import {Location} from '@angular/common';
import {FavoritesService} from "../../shared/services/Favorites_services/favorites.service";
import {GetUserService} from "../../shared/services/User_Services/get-user.service";
import {MenuItem} from 'primeng/api';
import Swal from "sweetalert2";
import {Router} from "@angular/router";
import {AuthService} from "../../shared/services/auth.service";

@Component({
  selector: 'app-favorites',
  templateUrl: './favorites.component.html',
  styleUrls: ['./favorites.component.scss']
})
export class FavoritesComponent implements OnInit {

  currentUserId !: number;
  advertisements : any = [];
  totalCount !: number;
  pageSize !: number;
  items!: MenuItem[];
  activeItem!: MenuItem;

  constructor(
    private location : Location,
    private favoritesServices : FavoritesService,
    private UserService : GetUserService,
    private router : Router,
    private authServices : AuthService
  ) { }

  ngOnInit(): void {

    if(!this.authServices.isLoggedIn){
      this.router.navigate(['/login']);
    }

    this.items = [
      {label: 'Anúncios', icon: 'pi pi-fw pi pi-mobile', command: () => {this.router.navigate(['/favorites'])}},
      {label: 'Eventos', icon: 'pi pi-fw pi-calendar', command: () => {this.router.navigate(['/favorite-events'])}}
    ]

    this.activeItem = this.items[0];

    this.UserService.getUser().subscribe( data => {
      this.currentUserId = data.ID;
    });

    this.getAdvertisements(1);
  }

  goBack(){
    this.location.back();
  }

  getAdvertisements(currentPageNumber: number){
    this.favoritesServices.GetFavorites(currentPageNumber).subscribe(data => {
      this.advertisements = data.data;
      this.totalCount = data.totalCount;
      this.pageSize = data.pageSize;
    });
  }

  RemoveFromFavorite(adId:number){
    Swal.fire({
      title: 'Remover',
      text: 'Deseja remover dos favoritos?',
      icon: 'question',
      confirmButtonText: 'Confirmar',
      cancelButtonText : 'Cancelar',
      showCancelButton: true
    }).then( r => {
      if(r.isConfirmed){
        this.favoritesServices.RemoveFavorite(this.currentUserId, adId).subscribe();
        window.location.reload();
      }
      else{
        r.dismiss
      }
    });
  };
}
