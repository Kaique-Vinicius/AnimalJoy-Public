import { Injectable } from '@angular/core';
import {HttpClient, HttpHeaders} from "@angular/common/http";
import {Animal} from "../../../Models/Animal";
import {Observable} from "rxjs";
import {Animal_Size} from "../../../Models/Animal_Size";

@Injectable({
  providedIn: 'root'
})
export class AnimalService {

  constructor(private _http: HttpClient) { }

  AddAnimalToEvent(animal : Animal, eventId : number){
    const httpOptions = {
      headers : new HttpHeaders({
        'Content-Type':'application/json',
        Authorization: 'Bearer ' + JSON.parse(<string>localStorage.getItem('user')).stsTokenManager.accessToken
      })
    };
    return this._http.post(`https://localhost:5001/animal?eventId=${eventId}`, JSON.stringify(animal), httpOptions);
  }

  GetEventAnimals(eventId: number){

    return this._http.get(`https://localhost:5001/animal?eventId=${eventId}`);
  }

  DeleteAnimal(eventId: number, animalId: number){
    const httpOptions = {
      headers : new HttpHeaders({
        Authorization: 'Bearer ' + JSON.parse(<string>localStorage.getItem('user')).stsTokenManager.accessToken
      })
    };
    return this._http.delete(`https://localhost:5001/animal?eventId=${eventId}&animalId=${animalId}`, httpOptions);
  }

  AnimalSize():Observable<Animal_Size[]>{
    return this._http.get<Animal_Size[]>(`https://localhost:5001/animal_port`);
  }
}
