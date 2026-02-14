import { Component, OnInit } from '@angular/core';
import {FormBuilder, FormGroup} from '@angular/forms';
import { DistrictService } from 'src/app/shared/services/District_Services/district.service';
import { RaceService } from 'src/app/shared/services/Race_Services/race-services.service';
import { SpeciesService } from 'src/app/shared/services/Species_Service/species-services.service';
import { GetUserService } from 'src/app/shared/services/User_Services/get-user.service';
import {EventsService} from "../../shared/services/Events_Services/events.service";
import {AnimalService} from "../../shared/services/Animal_Services/animal.service";
import {AuthService} from "../../shared/services/auth.service";

@Component({
  selector: 'app-events-tab',
  templateUrl: './events-tab.component.html',
  styleUrls: ['./events-tab.component.scss']
})
export class EventsTabComponent implements OnInit {

  formGroup !: FormGroup;
  display : boolean = false;
  ordenar : any = [];
  districts : any = [];
  species : any = [];
  races : any = [];
  userID !: number;
  events : any = [];
  totalCount !: number;
  pageSize !: number;
  sizes : any = [];

  constructor(
    private formBuilder : FormBuilder,
    private districtService : DistrictService,
    private speciesService : SpeciesService,
    private getRace : RaceService,
    private getUserData : GetUserService,
    private EventsService : EventsService,
    private sizeService : AnimalService,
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
        ordem : 'Menos recente',
        id : 2
      }
    ];

    this.getEvents(1);

    this.formGroup = this.formBuilder.group({
      selSpecies : [''],
      selRaces : [''],
      selSizes : [''],
      selDistrict : [''],
      searchInput : ['']
    });

    this.districtService.GetDistrict().subscribe( data => {
      this.districts = data;
    });

    this.speciesService.GetSpecies().subscribe( data => {
      this.species = data;
    });

    this.sizeService.AnimalSize().subscribe(data =>  {
      this.sizes = data;
    })
  }

  getEvents(currentPageNumber : number){
    this.EventsService.GetEventsTab(currentPageNumber).subscribe( data => {
      this.events = data.data;
      this.totalCount = data.totalCount;
      this.pageSize = data.pageSize;
    });
  };

  getEventsFiltered(currentPage : number){
    this.EventsService.GetEventsTabFiltered(currentPage, this.selSpecies?.value.id, this.selRaces?.value.ID, this.selSizes?.value.id, this.selDistrict?.value.id, this.searchInput?.value).subscribe(data => {
      this.events = data.data;
    });
  }

  getRaces(){
    this.getRace.GetRace(this.selSpecies?.value.id).subscribe(data => {
      this.races = data;
    });
  };

  cleanFilters(currentPage : number){
    this.selSpecies?.setValue('');
    this.selRaces?.setValue('');
    this.selSizes?.setValue('');
    this.selDistrict?.setValue('');

    this.EventsService.GetEventsTab(currentPage).subscribe( data => {
      this.events = data.data;
      this.totalCount = data.totalCount;
      this.pageSize = data.pageSize;
    });
  };

  get selSpecies(){
    return this.formGroup.get('selSpecies');
  }

  get selRaces(){
    return this.formGroup.get('selRaces');
  }

  get selSizes(){
    return this.formGroup.get('selSizes');
  }

  get selDistrict(){
    return this.formGroup.get('selDistrict');
  }

  get searchInput(){
    return this.formGroup.get('searchInput');
  }
}
