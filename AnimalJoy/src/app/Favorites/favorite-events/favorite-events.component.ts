import { Component, OnInit } from '@angular/core';
import {Location} from '@angular/common';
import {MenuItem} from 'primeng/api';
import {Router} from "@angular/router";
import {FavoritesService} from "../../shared/services/Favorites_services/favorites.service";
import {GetUserService} from "../../shared/services/User_Services/get-user.service";
import Swal from "sweetalert2";
import {AuthService} from "../../shared/services/auth.service";

@Component({
  selector: 'app-favorite-events',
  templateUrl: './favorite-events.component.html',
  styleUrls: ['./favorite-events.component.scss']
})
export class FavoriteEventsComponent implements OnInit {

  items!: MenuItem[];
  activeItem!: MenuItem;
  currentUserId !: number;
  events : any = [];
  totalCount !: number;
  pageSize !: number;

  constructor(
    private location : Location,
    private router : Router,
    private favoritesServices : FavoritesService,
    private userServices : GetUserService,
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

    this.activeItem = this.items[1];

    this.userServices.getUser().subscribe( data => {
      this.currentUserId = data.ID;
    });

    this.getEvents(1);
  }

  goBack(){
    this.location.back();
  };

  getEvents(currentPageNumber : number){
    this.favoritesServices.GetFavoriteEvents(currentPageNumber).subscribe( data => {
      console.log(data.data);
      this.events = data.data;
      this.totalCount = data.totalCount;
      this.pageSize = data.pageSize
    })
  };

  RemoveFromFavorite(eventId : number){
    Swal.fire({
      title: 'Remover',
      text: 'Deseja remover dos favoritos?',
      icon: 'question',
      confirmButtonText: 'Confirmar',
      cancelButtonText : 'Cancelar',
      showCancelButton: true
    }).then( r => {
      if(r.isConfirmed){
        this.favoritesServices.RemoveFavoriteEvent(eventId, this.currentUserId).subscribe();
        window.location.reload();
      }
      else{
        r.dismiss
      }
    });
  }

}
