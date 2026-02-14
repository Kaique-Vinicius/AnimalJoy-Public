import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import {GetEventData} from "../../../Models/GetEventData";
import {Observable} from "rxjs";
import {EventInfo} from "../../../Models/Event";
import {GetEventForUpdate} from "../../../Models/GetEventForUpdate";
import {GetEventForView} from "../../../Models/GetEventForView";
import {PaginationEvent} from "../../../Models/PaginationEvent";
import {PaginationPublicEvent} from "../../../Models/PaginationPublicEvent";

@Injectable({
  providedIn: 'root'
})
export class EventsService {

  constructor(private _http : HttpClient) { }

  GetHomeEvents(){
    return this._http.get('https://localhost:5001/events/gethomeevents');
  }

  GetUserEvents(currentPageNumber : number):Observable<PaginationEvent>{
    const httpOptions = {
      headers : new HttpHeaders({
        Authorization: 'Bearer ' + JSON.parse(<string>localStorage.getItem('user')).stsTokenManager.accessToken
      })
    }
    return this._http.get<PaginationEvent>(`https://localhost:5001/events/getuserevents?currentPageNumber=${currentPageNumber}`, httpOptions);
  }

  GetEventsTab(currentPageNumber : number):Observable<PaginationPublicEvent>{
    return this._http.get<PaginationPublicEvent>(`https://localhost:5001/events/geteventstab?currentPageNumber=${currentPageNumber}`);
  }

  GetEventsTabFiltered(currentPageNumber : number, specieId : string, raceId : string, sizeId : string, districtId : string, title : string):Observable<PaginationPublicEvent>{
    let url = `https://localhost:5001/events/geteventstab?currentPageNumber=${currentPageNumber}`;

    if(specieId){
      url += `&specieId=${specieId}`
    }

    if(raceId){
      url += `&raceId=${raceId}`
    }

    if(sizeId){
      url += `&sizeId=${sizeId}`
    }

    if(districtId){
      url += `&districtId=${districtId}`
    }

    if(title){
      url += `&title=${title}`
    }

    return this._http.get<PaginationPublicEvent>(url);
  }

  GetEventForUpdate(eventId : number){
    const httpOptions = {
      headers : new HttpHeaders({
        Authorization: 'Bearer ' + JSON.parse(<string>localStorage.getItem('user')).stsTokenManager.accessToken
      })
    };
    return this._http.get<GetEventForUpdate>(`https://localhost:5001/events/updateevent?eventId=${eventId}`, httpOptions);
  }

  GetEventForView(eventId : number){
    return this._http.get<GetEventForView>(`https://localhost:5001/events/getselectedevent?eventId=${eventId}`);
  }

  PostNewEvent(eventInfo : EventInfo){
    const httpOptions = {
      headers : new HttpHeaders({
        'Content-Type':'application/json',
        Authorization: 'Bearer ' + JSON.parse(<string>localStorage.getItem('user')).stsTokenManager.accessToken
      })
    };
    return this._http.post('https://localhost:5001/events', JSON.stringify(eventInfo), httpOptions);
  }

  UpdateEvent(eventData: EventInfo, eventId:number){
    const httpOptions = {
      headers : new HttpHeaders({
        'Content-Type': 'application/json',
        Authorization : 'Bearer ' + JSON.parse(<string>localStorage.getItem('user')).stsTokenManager.accessToken
      })
    };
    return this._http.put(`https://localhost:5001/events/${eventId}`, JSON.stringify(eventData), httpOptions);
  }

  DeleteEvent(eventId: number){
    const httpOptions = {
      headers : new HttpHeaders({
        Authorization : 'Bearer ' + JSON.parse(<string>localStorage.getItem('user')).stsTokenManager.accessToken
      })
    };
    return this._http.delete(`https://localhost:5001/events?eventId=${eventId}`, httpOptions);
  }

}
