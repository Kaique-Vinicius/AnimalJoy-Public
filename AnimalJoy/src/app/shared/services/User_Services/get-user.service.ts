import { Injectable } from '@angular/core';
import {HttpClient, HttpHeaders} from '@angular/common/http';
import {GetUserData} from "./getUserData";



@Injectable({
  providedIn: 'root'
})
export class GetUserService {

  constructor(private http : HttpClient) { }

  getUser(){
    const httpOptions = {
      headers: { 'Authorization': 'Bearer ' + JSON.parse(<string>localStorage.getItem('user')).stsTokenManager.accessToken}
    }
    return this.http.get<GetUserData>('https://localhost:5001/user', httpOptions);
  }
}
