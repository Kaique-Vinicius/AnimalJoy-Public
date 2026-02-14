import { Component, OnInit } from '@angular/core';
import {FormBuilder, FormGroup} from "@angular/forms";
import { DistrictService } from 'src/app/shared/services/District_Services/district.service';
import { RaceService } from 'src/app/shared/services/Race_Services/race-services.service';
import { SpeciesService } from 'src/app/shared/services/Species_Service/species-services.service';
import {AdvertisementsService} from "../../shared/services/Advertisements_Services/advertisements-services.service";
import {AnimalService} from "../../shared/services/Animal_Services/animal.service";
import {GetUserService} from "../../shared/services/User_Services/get-user.service";
import {AuthService} from "../../shared/services/auth.service";

@Component({
  selector: 'app-missing-animals-tab',
  templateUrl: './missing-animals-tab.component.html',
  styleUrls: ['./missing-animals-tab.component.scss']
})
export class MissingAnimalsTabComponent implements OnInit {

  formGroup !: FormGroup;
  display : boolean = false;
  advertisements : any = [];
  districts: any = [];
  species : any = [];
  sizes : any = [];
  races : any = [];
  ordenar : any = [];
  userId !: number;
  totalCount !: number;
  pageSize !: number;

  constructor(
    private forms : FormBuilder,
    private advertisementsService : AdvertisementsService,
    private districtService : DistrictService,
    private speciesService : SpeciesService,
    private animalSize : AnimalService,
    private raceService : RaceService,
    private userService : GetUserService,
    private authService : AuthService
  ) { }

  ngOnInit(): void {

    this.ordenar = [
      {
        ordem : 'Mais recente',
        id: 1
      },
      {
        ordem: 'Menos recente',
        id: 2
      }
    ]

    this.formGroup = this.forms.group({
      selSpecies : [''],
      selRaces : [''],
      selSize : [''],
      selDistrict : [''],
      ordenarPor : [''],
      searchInput : ['']
    });

    if(this.authService.isLoggedIn){
      this.userService.getUser().subscribe( data => {
        this.userId = data.ID;
      });
    }
    else{
      this.userId = 1;
    }

    this.getAdvertisements(1);

    this.districtService.GetDistrict().subscribe( data => {
      this.districts = data;
    });

    this.speciesService.GetSpecies().subscribe(data => {
      this.species = data;
    });

    this.animalSize.AnimalSize().subscribe( data => {
      this.sizes = data;
    });
  }

  getRaces(){
    this.raceService.GetRace(this.selSpecies?.value.id).subscribe( data => {
      this.races = data;
    })
  }

  cleanFilters(currentPage : number){
    this.selSpecies?.setValue('');
    this.selRaces?.setValue('');
    this.selSize?.setValue('');
    this.selDistrict?.setValue('');
    this.ordenarPor?.setValue('');
    this.minPrice?.setValue('');
    this.maxPrice?.setValue('');

    this.advertisementsService.GetSearchBarAdverts(1,0, currentPage).subscribe( data => {
      this.advertisements = data.data;
      this.totalCount = data.totalCount;
      this.pageSize = data.pageSize;
    });
  }

  getAdvertisements(currentPage : number){
    this.advertisementsService.GetSearchBarAdverts(1,0,currentPage).subscribe( data => {
      this.advertisements = data.data;
      this.totalCount = data.totalCount;
      this.pageSize = data.pageSize;
    })
  }

  getAdvertsFiltered(currentPage : number){
    this.advertisementsService.GetAdvertsFiltered(1,0,currentPage, this.selSpecies?.value.id, this.selRaces?.value.ID, this.selSize?.value.id, this.selDistrict?.value.id, this.searchInput?.value, '0', '0').subscribe(data => {
      this.advertisements = data.data;
    })
  }

  get selSpecies(){
    return this.formGroup.get('selSpecies');
  }

  get selRaces(){
    return this.formGroup.get('selRaces');
  }

  get selSize(){
    return this.formGroup.get('selSize');
  }

  get selDistrict(){
    return this.formGroup.get('selDistrict');
  }

  get ordenarPor(){
    return this.formGroup.get('ordenarPor');
  }

  get searchInput(){
    return this.formGroup.get('searchInput');
  }

  get minPrice(){
    return this.formGroup.get('minPrice');
  }

  get maxPrice(){
    return this.formGroup.get('maxPrice');
  }

}
