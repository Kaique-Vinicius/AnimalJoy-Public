import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import {Specie} from "../../../Models/specie";
import {Observable} from "rxjs";

@Injectable({
  providedIn: 'root'
})
export class SpeciesService {

  constructor(private _http : HttpClient) { }

  GetSpecies():Observable<Specie[]>{
    return this._http.get<Specie[]>('https://localhost:5001/species');
  }
}
