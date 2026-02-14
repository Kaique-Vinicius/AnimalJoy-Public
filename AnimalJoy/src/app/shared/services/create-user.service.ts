import { Injectable } from '@angular/core';
import {HttpClient, HttpHeaders} from "@angular/common/http";
import {CreateUser} from "../../Models/create-user";

@Injectable({
  providedIn: 'root'
})
export class CreateUserService {

  constructor(private http: HttpClient) { }

  CreateUser(user: CreateUser) {
    const httpOption = {
      headers: new HttpHeaders({
        "Content-Type":"application/json"
      })
    }

    return this.http.post('https://localhost:5001/user', JSON.stringify(user), httpOption)
  }
}
