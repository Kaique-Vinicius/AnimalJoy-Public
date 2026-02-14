import { Component, OnInit } from '@angular/core';
import { AdvertisementsService } from 'src/app/shared/services/Advertisements_Services/advertisements-services.service';
import {DistrictService} from "../../shared/services/District_Services/district.service";
import {SpeciesService} from "../../shared/services/Species_Service/species-services.service";
import {FormBuilder, FormGroup} from '@angular/forms';
import {RaceService} from "../../shared/services/Race_Services/race-services.service";
import {GetUserService} from "../../shared/services/User_Services/get-user.service";
import {FavoritesService} from "../../shared/services/Favorites_services/favorites.service";
import {AnimalService} from "../../shared/services/Animal_Services/animal.service";
import {AuthService} from "../../shared/services/auth.service";

@Component({
  selector: 'app-adoption-tab',
  templateUrl: './adoption-tab.component.html',
  styleUrls: ['./adoption-tab.component.scss']
})
export class AdoptionTabComponent implements OnInit {

  formGroup !: FormGroup;
  display : boolean = false;
  advertisements : any = [];
  districts : any = [];
  species : any = [];
  sizes : any = [];
  races : any = [];
  ordenar : any = [];
  userID !: number;
  favoriteAds : any = [];
  totalCount !: number;
  pageSize !: number;

  constructor(
    private advertisementsService : AdvertisementsService,
    private districtService : DistrictService,
    private speciesService : SpeciesService,
    private animalSize : AnimalService,
    private forms : FormBuilder,
    private getRace: RaceService,
    private getUserData : GetUserService,
    private favoritesServices : FavoritesService,
    private authService : AuthService
  ) { }

  ngOnInit(): void {

    if(this.authService.isLoggedIn){
      this.getUserData.getUser().subscribe( data => {
        this.userID = data.ID;
      });
    }
    else{
      this.userID = 1;
    }

    this.ordenar = [
      {
        ordem : 'Mais recente',
        id : 1
      },
      {
        ordem: 'Menos recente',
        id : 2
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

  getAdvertisements(currentPage : number){
    this.advertisementsService.GetSearchBarAdverts(0, 1, currentPage).subscribe( data => {
      this.advertisements = data.data;
      this.totalCount = data.totalCount;
      this.pageSize = data.pageSize
    });
  }

  cleanFilters(currentPage:number){
    this.selSpecies?.setValue('');
    this.selRaces?.setValue('');
    this.selSize?.setValue('');
    this.selDistrict?.setValue('');
    this.ordenarPor?.setValue('');

    this.advertisementsService.GetSearchBarAdverts(0,1, currentPage).subscribe( data => {
      this.advertisements = data.data;
      this.totalCount = data.totalCount;
      this.pageSize = data.pageSize;
    });
  }

  getRaces(){
    this.getRace.GetRace(this.selSpecies?.value.id).subscribe(data => {
      this.races = data;
    });
  }

  GetFilteredAds(currentPageNumber : number){
    this.advertisementsService.GetAdvertsFiltered(0,1,currentPageNumber,this.selSpecies?.value.id, this.selRaces?.value.ID,this.selSize?.value.id,this.selDistrict?.value.id,this.searchInput?.value, '0', '0').subscribe( data => {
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
}
