import {Component, OnInit, ViewChild} from '@angular/core';
import {Location} from '@angular/common';
import {GetUserService} from "../../shared/services/User_Services/get-user.service";
import {AdvertisementsService} from "../../shared/services/Advertisements_Services/advertisements-services.service";
import {ActivatedRoute, Router} from '@angular/router';
import {FavoritesService} from "../../shared/services/Favorites_services/favorites.service";
import {FavoriteDto} from "../../Models/FavoriteDto";
import {AuthService} from "../../shared/services/auth.service";

@Component({
  selector: 'app-view-advertisement',
  templateUrl: './view-advertisement.component.html',
  styleUrls: ['./view-advertisement.component.scss']
})
export class ViewAdvertisementComponent implements OnInit {

  @ViewChild("gmap") gmap : any;

  userName!: string;
  userPhoneNumber!: string;
  userEmail!: string;
  userImage!: string;
  advertisementId!: number;
  advertDistrict!: string;
  advertTitle!: string;
  advertPrice!: number;
  advertDescription!: string;
  advertIsForAdoption!: boolean;
  advertIsLost!: boolean;
  advertPhoto!: string;
  options: any;
  overlays: any = [];
  currentUserId !: number
  favorite : any = [];
  isAdvertisementOwner !: boolean;

  constructor(
    private location : Location,
    private getUserData: GetUserService,
    private getAdvertData: AdvertisementsService,
    private activatedRoute : ActivatedRoute,
    private userService : GetUserService,
    private favoritesServices : FavoritesService,
    private authService : AuthService,
    private router : Router
  ) { }

  ngOnInit(): void {
    this.options = {
      center: {lat: 38.73196457785464, lng: -9.15777176216633},
      zoom: 12
    }
6
    this.activatedRoute.params.subscribe(params => {
      this.advertisementId = params['advertisementId'];
    });

    if(this.authService.isLoggedIn){
      this.userService.getUser().subscribe( data => {
        this.currentUserId = data.ID;

        this.favoritesServices.CheckForFavorite(this.advertisementId, data.ID).subscribe(data => {
          this.favorite = data;
        });
      });
    }
    else{
      this.currentUserId = 1;
    }

    this.getAdvertData.GetSelectedAdvertisement(this.advertisementId).subscribe(data => {
      if(data.userID == this.currentUserId){
        this.isAdvertisementOwner = true;
      }
      else{
        this.isAdvertisementOwner = false;
      }
      this.userName = data.userName;
      this.userImage = data.userImgUrl;
      this.userPhoneNumber = data.userPhoneNumber;
      this.userEmail = data.userEmail;
      this.advertTitle = data.adTitle;
      this.advertDescription = data.adDescription;
      this.advertPrice = data.adPrice;
      this.advertDistrict = data.districtName;
      this.advertIsForAdoption = data.isForAdoption;
      this.advertIsLost = data.isMissing;
      this.advertPhoto = data.ad_FireStore_imgUrl;
      this.gmap.map.setCenter(new google.maps.LatLng(data.Latitude, data.Longitude));
      this.gmap.map.panTo(new google.maps.LatLng(data.Latitude, data.Longitude));
      this.overlays.push(new google.maps.Marker({
        position: {lat: data.Latitude, lng: data.Longitude}, title: data.adTitle
      }));
    });
  }

  AddToFavorites(){
    if(!this.authService.isLoggedIn){
      this.router.navigate(['/login'])
    }
    else{
      const favoriteDto : FavoriteDto = {
        adID : this.advertisementId,
        userID : this.currentUserId
      }
      this.favoritesServices.AddFavorites(favoriteDto).subscribe();
      window.location.reload();
    }
  }

  RemoveFromFavorite(){
    this.favoritesServices.RemoveFavorite(this.currentUserId, this.advertisementId).subscribe();
    window.location.reload();
  }

  goBack(){
    this.location.back();
  }
}
