import { Component, OnInit } from '@angular/core';
import {GetUserService} from "../../shared/services/User_Services/get-user.service";
import {EventsService} from "../../shared/services/Events_Services/events.service";
import {Location} from '@angular/common';
import Swal from "sweetalert2";
import {AuthService} from "../../shared/services/auth.service";
import {Router} from "@angular/router";

@Component({
  selector: 'app-my-events',
  templateUrl: './my-events.component.html',
  styleUrls: ['./my-events.component.scss']
})
export class MyEventsComponent implements OnInit {

  userEvents: any = [];
  eventDate !: string;
  totalCount !: number;
  pageSize !: number;

  constructor(
    private getUserData : GetUserService,
    private eventServices : EventsService,
    private location : Location,
    private authServices : AuthService,
    private router : Router
  ) { }

  ngOnInit(): void {

    if(!this.authServices.isLoggedIn){
      this.router.navigate(['/login']);
    }

    this.getAllEvents(1);
  }

  DeleteEvent(eventId:number){
    Swal.fire({
      title: 'Apagar Evento',
      text: 'Deseja apagar o evento?',
      icon: 'question',
      confirmButtonText: 'Confirmar',
      cancelButtonText : 'Cancelar',
      showCancelButton: true
    }).then( r => {
      if(r.isConfirmed){
        this.eventServices.DeleteEvent(eventId).subscribe();
        window.location.reload();
      }
      else{
        r.dismiss
      }
    });
  };

  getAllEvents(currentPageNumber : number){
    this.eventServices.GetUserEvents(currentPageNumber).subscribe( data => {
      this.userEvents = data.data;
      this.totalCount  = data.totalCount;
      this.pageSize = data.pageSize;
    });
  }

  goBack(){
    this.location.back();
  }
}
