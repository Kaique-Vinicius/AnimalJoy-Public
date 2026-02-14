import { Injectable } from '@angular/core';
import {HttpClient, HttpHeaders} from '@angular/common/http';
import {District} from "../../../Models/district";
import {Observable} from "rxjs";

@Injectable({
  providedIn: 'root'
})
export class DistrictService {

  constructor(private _http : HttpClient) { }

  GetDistrict():Observable<District[]>{
    return this._http.get<District[]>('https://localhost:5001/district');
  }
}
