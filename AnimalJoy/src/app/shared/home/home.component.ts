import { Component, OnInit } from '@angular/core';
import {EventsService} from "../services/Events_Services/events.service";


@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})

export class HomeComponent implements OnInit {

  events : any = [];

  constructor(private eventsServices : EventsService) {
  }

  ngOnInit(): void {
    this.eventsServices.GetHomeEvents().subscribe( data => {
      this.events = data;
    });
  }
}
