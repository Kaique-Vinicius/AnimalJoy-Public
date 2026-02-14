import { Injectable } from '@angular/core';
import {HttpClient, HttpHeaders} from "@angular/common/http";
import {Advertisement} from "../../../Models/Advertisement";
import {Observable} from "rxjs";
import {GetAdvertData} from "../../../Models/GetAdvertInformation";
import {PaginationAdvertisement} from "../../../Models/PaginationAdvertisement";
import {PaginationPublicAdverts} from "../../../Models/PaginationPublicAdverts";

@Injectable({
  providedIn: 'root'
})
export class AdvertisementsService {

  constructor(private _http : HttpClient) { }

  PostAdvertisement(advertisement: Advertisement){
    const httpOptions = {
      headers : new HttpHeaders({
        'Content-Type':'application/json',
        Authorization: 'Bearer ' + JSON.parse(<string>localStorage.getItem('user')).stsTokenManager.accessToken
      })
    };
    return this._http.post('https://localhost:5001/advertisements', JSON.stringify(advertisement), httpOptions);
  }

  GetUserAdvertisements(currentPage : number):Observable<PaginationAdvertisement>{
    const httpOptions = {
      headers : new HttpHeaders({
        Authorization: 'Bearer ' + JSON.parse(<string>localStorage.getItem('user')).stsTokenManager.accessToken
      })
    };
    return this._http.get<PaginationAdvertisement>(`https://localhost:5001/advertisements/getuseradvertisements?currentPage=${currentPage}`, httpOptions);
  }

  GetSelectedAdvertisement(adId:number){
    return this._http.get<GetAdvertData>(`https://localhost:5001/advertisements/getselectedadvertisement/${adId}`);
  }

  UpdateAdvertisement(advertisement : Advertisement, adID: number){
    const httpOptions = {
      headers : new HttpHeaders({
        'Content-Type': 'application/json',
        Authorization : 'Bearer ' + JSON.parse(<string>localStorage.getItem('user')).stsTokenManager.accessToken
      })
    };
    return this._http.put(`https://localhost:5001/advertisements/${adID}`, JSON.stringify(advertisement), httpOptions);
  }

  DeleteAdvertisement(adId:number){
    const httpOptions = {
      headers : new HttpHeaders({
        Authorization : 'Bearer ' + JSON.parse(<string>localStorage.getItem('user')).stsTokenManager.accessToken
      })
    };
    return this._http.delete(`https://localhost:5001/advertisements/${adId}`, httpOptions);
  }

  GetSearchBarAdverts(isMissing:number, isForAdoption:number, currentPage : number):Observable<PaginationPublicAdverts>{
    return this._http.get<PaginationPublicAdverts>(`https://localhost:5001/advertisements/searchtabadvertisements?isForAdoption=${isForAdoption}&isMissing=${isMissing}&currentPageNumber=${currentPage}`);
  }

  GetAdvertsFiltered(isMissing:number, isForAdoption:number, currentPage: number, specieId: string, raceId: string, sizeId: string, districtId : string, title : string, minPrice : string, maxPrice : string):Observable<PaginationPublicAdverts>{
    let url = `https://localhost:5001/advertisements/searchtabadvertisements?isForAdoption=${isForAdoption}&isMissing=${isMissing}&currentPageNumber=${currentPage}`;

    if(specieId){
      url += `&specieId=${specieId}`;
    }

    if(raceId){
      url += `&raceId=${raceId}`;
    }

    if(sizeId){
      url += `&sizeId=${sizeId}`;
    }

    if(districtId){
      url += `&districtId=${districtId}`;
    }

    if(title){
      url +=`&title=${title}`;
    }

    if(minPrice){
      url += `&minPrice=${minPrice}`;
    }

    if(maxPrice){
      url += `&maxPrice=${maxPrice}`;
    }

    return this._http.get<PaginationPublicAdverts>(url);
  }
}
