import { Injectable } from '@angular/core';
import {HttpClient} from "@angular/common/http";
import {Race} from "../../../Models/race";
import {Observable} from "rxjs";

@Injectable({
  providedIn: 'root'
})
export class RaceService {

  constructor(private _http:HttpClient) { }

  GetRace(specieID:any):Observable<Race[]>{
    return this._http.get<Race[]>(`https://localhost:5001/race?id=${specieID}`);
  }
}
