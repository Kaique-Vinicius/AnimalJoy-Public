import {Component, OnInit, ViewChild} from '@angular/core';
import {Location} from '@angular/common';
import {ActivatedRoute, Router} from '@angular/router';
import {EventsService} from "../../shared/services/Events_Services/events.service";
import { AnimalService } from 'src/app/shared/services/Animal_Services/animal.service';
import {FavoritesService} from "../../shared/services/Favorites_services/favorites.service";
import {GetUserService} from "../../shared/services/User_Services/get-user.service";
import {FavoriteEventDto} from "../../Models/FavoriteDto";
import {AuthService} from "../../shared/services/auth.service";

@Component({
  selector: 'app-view-event',
  templateUrl: './view-event.component.html',
  styleUrls: ['./view-event.component.scss']
})
export class ViewEventComponent implements OnInit {

  @ViewChild("gmap") gmap : any;

  eventId !: number;
  options: any;
  overlays: any = [];
  eventTitle !: string;
  eventDescription !: string;
  eventImage !: string;
  eventDate !: string;
  eventDateEnd !: string;
  userImage !: string;
  userPhone !: string;
  userEmail !: string;
  userName !: string;
  districtName !: string;
  eventAnimals : any = [];
  isEventOwner !: boolean;
  favorite : any = [];
  currentUserId !: number;

  constructor(
    private location : Location,
    private activatedRoute : ActivatedRoute,
    private eventServices: EventsService,
    private animalService : AnimalService,
    private favoritesServices : FavoritesService,
    private getUser : GetUserService,
    private authService : AuthService,
    private router : Router
  ) { }

  ngOnInit(): void {
    this.options = {
      center: {lat: 38.73196457785464, lng: -9.1577717621663},
      zoom: 12
    }

    this.activatedRoute.params.subscribe( params => {
      this.eventId = params['id'];
    });

    if(this.authService.isLoggedIn){
      this.getUser.getUser().subscribe(data => {
        this.currentUserId = data.ID;

        this.favoritesServices.CheckForFavoriteEvent(this.eventId, data.ID).subscribe( data => {
          this.favorite = data;
        })
      })
    }
    else{
      this.currentUserId = 1;
    }

    this.eventServices.GetEventForView(this.eventId).subscribe(data => {
      if(data.userID == this.currentUserId){
        this.isEventOwner = true;
      }
      else{
        this.isEventOwner = false;
      }
      this.eventTitle = data.eventName;
      this.eventDescription = data.eventDescription;
      this.eventImage = data.eventFireStore_imgUrl;
      this.eventDate = data.eventDate.substring(0, 10);
      this.eventDateEnd = data.eventDateEnd.substring(0, 10);
      this.userImage = data.userImgUrl;
      this.userPhone = data.userPhoneNumber;
      this.userEmail = data.userEmail;
      this.userName = data.userName;
      this.districtName = data.districtName;

      this.gmap.map.setCenter(new google.maps.LatLng(data.Latitude, data.Longitude));
      this.gmap.map.panTo(new google.maps.LatLng(data.Latitude, data.Longitude));
      this.overlays.push(new google.maps.Marker({
        position: {lat: data.Latitude, lng: data.Longitude}, title: data.eventName
      }));
    });

    this.animalService.GetEventAnimals(this.eventId).subscribe( data => {
      this.eventAnimals = data;
    });
  }

  goBack(){
    this.location.back();
  }

  AddToFavorites(){

    if(this.authService.isLoggedIn){
      const favoriteDto : FavoriteEventDto = {
        eventID : this.eventId,
        userID : this.currentUserId
      }
      this.favoritesServices.AddFavoriteEvent(favoriteDto).subscribe();
      window.location.reload();
    }
    else{
      this.router.navigate(['/login']);
    }
  }

  RemoveFromFavorite(){
    this.favoritesServices.RemoveFavoriteEvent(this.eventId, this.currentUserId).subscribe();
    window.location.reload();
  }
}
