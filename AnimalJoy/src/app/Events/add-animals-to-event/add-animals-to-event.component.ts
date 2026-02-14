import { Component, OnInit } from '@angular/core';
import {ActivatedRoute} from "@angular/router";
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {SpeciesService} from "../../shared/services/Species_Service/species-services.service";
import { AnimalService } from 'src/app/shared/services/Animal_Services/animal.service';
import {RaceService} from "../../shared/services/Race_Services/race-services.service";
import Swal from "sweetalert2";
import {Animal} from "../../Models/Animal";

@Component({
  selector: 'app-add-animals-to-event',
  templateUrl: './add-animals-to-event.component.html',
  styleUrls: ['./add-animals-to-event.component.scss']
})
export class AddAnimalsToEventComponent implements OnInit {

  formGroup !: FormGroup;
  species : any = [];
  sizes : any = [];
  races : any = [];
  animals : any = [];
  id !: number;

  constructor(
    private activatedRoute : ActivatedRoute,
    private speciesService : SpeciesService,
    private animalService: AnimalService,
    private raceService: RaceService,
    private formBuilder : FormBuilder,
  ) { }

  ngOnInit(): void {
    this.activatedRoute.params.subscribe( params => {
      this.id = params['eventId'];
    });

    this.formGroup = this.formBuilder.group({
      selSpecies: ['', [Validators.required]],
      selRaces: ['', [Validators.required]],
      selSizes: ['', [Validators.required]]
    });

    this.speciesService.GetSpecies().subscribe( data => {
      this.species = data;
    });

    this.animalService.AnimalSize().subscribe( data => {
      this.sizes = data;
    });

    this.animalService.GetEventAnimals(this.id).subscribe( data => {
      this.animals = data;
    });
  };

  getRaces(){
    this.raceService.GetRace(this.selSpecies?.value.id).subscribe( data => {
      this.races = data;
    });
  };

  addAnimal(){
    const animal : Animal = {
      raceID : this.selRaces?.value.ID,
      sizeID : this.selSizes?.value.id,
      specieID : this.selSpecies?.value.id
    }
    this.animalService.AddAnimalToEvent(animal, this.id).subscribe( () => {
      window.location.reload();
    });
  };

  DeleteAnimal(animalId:number){
    Swal.fire({
      title: 'Apagar animal',
      text: 'Deseja apagar o animal?',
      icon: 'question',
      confirmButtonText: 'Confirmar',
      cancelButtonText : 'Cancelar',
      showCancelButton: true
    }).then( r => {
      if(r.isConfirmed){
        this.animalService.DeleteAnimal(this.id, animalId).subscribe();
        window.location.reload();
      }
      else{
        r.dismiss
      }
    });
  }

  get selSpecies(){
    return this.formGroup.get('selSpecies');
  }

  get selRaces(){
    return this.formGroup.get('selRaces');
  }

  get selSizes(){
    return this.formGroup.get('selSizes');
  }
}
