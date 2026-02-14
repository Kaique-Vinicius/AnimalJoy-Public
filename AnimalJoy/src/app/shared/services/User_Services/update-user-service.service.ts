import { Injectable } from '@angular/core';
import {HttpClient, HttpHeaders} from "@angular/common/http";
import {UpdateUserDTO} from "./UpdateUserDTO";

@Injectable({
  providedIn: 'root'
})
export class UpdateUserService {
  constructor(private http: HttpClient) { }

  UpdateUserInfo(user: UpdateUserDTO, userId: any){
    const httpOptions = {
      headers : new HttpHeaders({
        'Content-Type': 'application/json',
        Authorization : 'Bearer ' + JSON.parse(<string>localStorage.getItem('user')).stsTokenManager.accessToken
      })
    }
    return this.http.put(`https://localhost:5001/user/${userId}`, JSON.stringify(user), httpOptions)
  }
}
