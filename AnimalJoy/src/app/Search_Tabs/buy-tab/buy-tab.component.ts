import { Component, OnInit } from '@angular/core';
import {AdvertisementsService} from "../../shared/services/Advertisements_Services/advertisements-services.service";
import {DistrictService} from "../../shared/services/District_Services/district.service";
import {SpeciesService} from "../../shared/services/Species_Service/species-services.service";
import {FormBuilder, FormGroup} from "@angular/forms";
import {RaceService} from "../../shared/services/Race_Services/race-services.service";
import {AnimalService} from "../../shared/services/Animal_Services/animal.service";
import {GetUserService} from "../../shared/services/User_Services/get-user.service";
import {AuthService} from "../../shared/services/auth.service";

@Component({
  selector: 'app-buy-tab',
  templateUrl: './buy-tab.component.html',
  styleUrls: ['./buy-tab.component.scss']
})
export class BuyTabComponent implements OnInit {

  formGroup !: FormGroup;
  display : boolean = false;
  advertisements : any = [];
  districts : any = [];
  species : any = [];
  sizes : any = [];
  races : any = [];
  ordenar : any = [];
  userId !: number;
  totalCount !: number;
  pageSize !: number;

  constructor(
    private advertisementServices : AdvertisementsService,
    private districtService : DistrictService,
    private speciesService : SpeciesService,
    private animalSize : AnimalService,
    private forms : FormBuilder,
    private getRace: RaceService,
    private userService : GetUserService,
    private authService : AuthService
  ) { }

  ngOnInit(): void {
    this.ordenar = [
      {
        ordem : 'Mais recente',
        id : 1
      },
      {
        ordem : 'Menos recentes',
        id : 2
      }
    ]

    this.formGroup = this.forms.group({
      selSpecies : [''],
      selRaces : [''],
      selSize : [''],
      selDistrict : [''],
      ordenarPor : [''],
      searchInput : [''],
      minPrice : [''],
      maxPrice : ['']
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

    this.speciesService.GetSpecies().subscribe( data => {
      this.species = data;
    });

    this.animalSize.AnimalSize().subscribe( data => {
      this.sizes = data;
    });
  }

  cleanFilters(currentPage : number){
    this.selSpecies?.setValue('');
    this.selRaces?.setValue('');
    this.selSize?.setValue('');
    this.selDistrict?.setValue('');
    this.ordenarPor?.setValue('');
    this.minPrice?.setValue('');
    this.maxPrice?.setValue('');

    this.advertisementServices.GetSearchBarAdverts(0,0, currentPage).subscribe( data => {
      this.advertisements = data.data;
      this.totalCount = data.totalCount;
      this.pageSize = data.pageSize;
    });
  }

  getRaces(){
    this.getRace.GetRace(this.selSpecies?.value.id).subscribe( data => {
      this.races = data;
    })
  }

  getAdvertisements(currentPage : number){
    this.advertisementServices.GetSearchBarAdverts(0,0, currentPage).subscribe( data => {
      this.advertisements = data.data;
      this.totalCount = data.totalCount;
      this.pageSize = data.pageSize;
    });
  }

  getAdsFiltered(currentPage:number){
    this.advertisementServices.GetAdvertsFiltered(0,0,currentPage, this.selSpecies?.value.id,this.selRaces?.value.ID,this.selSize?.value.id, this.selDistrict?.value.id, this.searchInput?.value, this.minPrice?.value, this.maxPrice?.value).subscribe(data=>{
      this.advertisements = data.data;
    });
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
