import { Injectable } from '@angular/core';
import {HttpClient, HttpHeaders} from "@angular/common/http";
import {FavoriteDto, FavoriteEventDto} from "../../../Models/FavoriteDto";
import {Observable} from "rxjs";
import {PaginationFavAds, PaginationFavEvents} from "../../../Models/PaginationFavAds";

@Injectable({
  providedIn: 'root'
})
export class FavoritesService {

  constructor(private _http: HttpClient) { }

  AddFavorites(favoriteDto : FavoriteDto){
    const httpOptions = {
      headers : new HttpHeaders({
        'Content-Type': 'application/json',
        Authorization : 'Bearer ' + JSON.parse(<string>localStorage.getItem('user')).stsTokenManager.accessToken
      })
    };
    return this._http.post(`https://localhost:5001/favorites/addfavoiteadverts`, JSON.stringify(favoriteDto), httpOptions);
  }

  GetFavorites(currentPageNumber: number):Observable<PaginationFavAds>{
    const httpOptions = {
      headers : new HttpHeaders({
        Authorization: 'Bearer ' + JSON.parse(<string>localStorage.getItem('user')).stsTokenManager.accessToken
      })
    }
    return this._http.get<PaginationFavAds>(`https://localhost:5001/favorites/getfavoriteadverts?currentPageNumber=${currentPageNumber}`, httpOptions);
  }

  RemoveFavorite(userId: number, adId: number){
    const httpOptions = {
      headers : new HttpHeaders({
        Authorization: 'Bearer ' + JSON.parse(<string>localStorage.getItem('user')).stsTokenManager.accessToken
      })
    }
    return this._http.delete(`https://localhost:5001/favorites/deletefavoritead?adId=${adId}&userId=${userId}`, httpOptions);
  }

  CheckForFavorite(adID: number, userId:number){
    const httpOptions = {
      headers : new HttpHeaders({
        Authorization : 'Bearer ' + JSON.parse(<string>localStorage.getItem('user')).stsTokenManager.accessToken
      })
    };
    return this._http.get(`https://localhost:5001/favorites/checkforfavoritead?adId=${adID}&userId=${userId}`, httpOptions);
  }

  AddFavoriteEvent(favoriteEventDto : FavoriteEventDto){
    const httpOptions = {
      headers : new HttpHeaders({
        'Content-Type':'application/json',
        Authorization : 'Bearer ' + JSON.parse(<string>localStorage.getItem('user')).stsTokenManager.accessToken
      })
    };
    return this._http.post(`https://localhost:5001/favorites/addfavoriteevent`, JSON.stringify(favoriteEventDto), httpOptions);
  }

  GetFavoriteEvents(currentPageNumber : number):Observable<PaginationFavEvents>{
    const httpOptions = {
      headers : new HttpHeaders({
        Authorization: 'Bearer ' + JSON.parse(<string>localStorage.getItem('user')).stsTokenManager.accessToken
      })
    };
    return this._http.get<PaginationFavEvents>(`https://localhost:5001/favorites/getfavoriteevents?currentPageNumber=${currentPageNumber}`, httpOptions);
  }

  RemoveFavoriteEvent(eventId : number, userId : number){
    const httpOptions = {
      headers : new HttpHeaders({
        Authorization: 'Bearer ' + JSON.parse(<string>localStorage.getItem('user')).stsTokenManager.accessToken
      })
    };
    return this._http.delete(`https://localhost:5001/favorites/removeeventfromfavs?eventId=${eventId}&userId=${userId}`, httpOptions)
  }

  CheckForFavoriteEvent(eventId : number, userId : number){
    const httpOptions = {
      headers : new HttpHeaders({
        Authorization : 'Bearer ' + JSON.parse(<string>localStorage.getItem('user')).stsTokenManager.accessToken
      })
    };
    return this._http.get(`https://localhost:5001/favorites/checkforfavoriteevent?eventId=${eventId}&userId=${userId}`, httpOptions)
  }
}
