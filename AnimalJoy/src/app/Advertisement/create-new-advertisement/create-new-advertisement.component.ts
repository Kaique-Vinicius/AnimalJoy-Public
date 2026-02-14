import {Component, ElementRef, OnInit, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from '@angular/forms';
import {SpeciesService} from '../../shared/services/Species_Service/species-services.service'
import {Router} from "@angular/router";
import {RaceService} from "../../shared/services/Race_Services/race-services.service";
import {MessageService} from "primeng/api";
import {DistrictService} from "../../shared/services/District_Services/district.service";
import {AdvertisementsService} from "../../shared/services/Advertisements_Services/advertisements-services.service";
import {AngularFireStorage} from "@angular/fire/compat/storage";
import {Advertisement} from "../../Models/Advertisement";
import {GetUserService} from "../../shared/services/User_Services/get-user.service";
import {Location} from '@angular/common';
import {AnimalService} from "../../shared/services/Animal_Services/animal.service";
import {AuthService} from "../../shared/services/auth.service";

@Component({
  selector: 'app-create-new-advertisement',
  templateUrl: './create-new-advertisement.component.html',
  styleUrls: ['./create-new-advertisement.component.scss']
})
export class CreateNewAdvertisementComponent implements OnInit {

  @ViewChild("img") AdImage !: ElementRef;

  options: any;
  overlays: any = [];
  selectedPosition: any;
  infoWindow: any;
  species: any = [];
  adImage: any;
  imgSrc : string = '../../../assets/ad-image.png';
  advertise!: FormGroup;
  races: any = [];
  district: any = [];
  animalSize: any = [];
  userID !: number;

  constructor(
    private getSpecies: SpeciesService,
    private forms: FormBuilder,
    private router: Router,
    private getRace: RaceService,
    private getDist: DistrictService,
    private getAnimalSize: AnimalService,
    private afStorage: AngularFireStorage,
    private postAdvertisement: AdvertisementsService,
    private messageService : MessageService,
    private getUser : GetUserService,
    private location : Location,
    private authServices : AuthService
  ) { }

  ngOnInit(): void {

    if(!this.authServices.isLoggedIn){
      this.router.navigate(['/login']);
    }

    this.options = {
      center: {lat: 38.73196457785464, lng: -9.15777176216633},
      zoom: 12
    };

    this.infoWindow = new google.maps.InfoWindow();

    this.advertise = this.forms.group({
      adTitle: ['', [Validators.required, Validators.maxLength(50)]],
      selSpecies: ['', [Validators.required]],
      selRaces: ['', [Validators.required]],
      adDescription: ['', [Validators.required, Validators.minLength(40), Validators.maxLength(200)]],
      adPhoto: ['', [Validators.required]],
      selDistricts: ['',[Validators.required]],
      selAnimalSize: ['', [Validators.required]],
      isForAdoption: [''],
      isLost: [''],
      adPrice: ['', [Validators.min(1)]]
    });

    //GET SPECIES
    this.getSpecies.GetSpecies().subscribe(data => {
      this.species = data;
    });

    //GET DISTRICTS
    this.getDist.GetDistrict().subscribe(data => {
      this.district = data;
    });

    //GET ANIMAL SIZE
    this.getAnimalSize.AnimalSize().subscribe(data => {
      this.animalSize = data;
    })

    //GET CURRENT USER ID
    this.getUser.getUser().subscribe(data => {
      this.userID = data.ID;
    })
  }

  getRaces(){
    this.getRace.GetRace(this.selSpecies?.value.id).subscribe(data => {
      this.races = data;
    });
  }

  AdImagePreview(e : Event){
    const target = e.target as HTMLInputElement;
    const files = target.files as FileList;
    const file = files.item(0);

    if(file){
      if(file.size/1024/1024 < 2 && file.type.split('/')[0] === 'image'){
        this.adImage = file;
        let reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => {
          this.AdImage.nativeElement.src = reader.result;
        }
      }
    }
  }

  handleMapClick(event:any){
    this.selectedPosition = event.latLng;
    this.overlays = [new google.maps.Marker({position: {lat: this.selectedPosition.lat(), lng: this.selectedPosition.lng()}})];
  }

  //CLEAR MAP
  cleanMap(){
    this.overlays = [];
  }

  createAdvertisement(){
    if(this.adImage != undefined){
      let filePath = `Advertisements/${this.adImage?.name}_${new Date().getTime()}`;
      let fileRef = this.afStorage.ref(filePath);

      if(this.isForAdoption?.value == ""){
        this.isForAdoption?.setValue(false);
        if(this.isLost?.value == ""){
          this.isLost?.setValue(false);
        }
        else{
          this.adPrice?.setValue(0);
          this.isForAdoption?.setValue(false);
        }
      }
      else{
        this.adPrice?.setValue(0);
        this.isLost?.setValue(false);
      }

      this.afStorage
        .upload(filePath, this.adImage)
        .then( () => {
          fileRef.getDownloadURL().subscribe((url) => {
            const adInfo : Advertisement = {
              adTitle : this.adTitle?.value,
              adDescription : this.adDescription?.value,
              adPrice: this.adPrice?.value,
              ad_FireStore_imgUrl : url,
              isForAdoption : this.isForAdoption?.value,
              isMissing : this.isLost?.value,
              districtID : this.selDistricts?.value.id,
              userID : this.userID,
              lat : this.selectedPosition.lat(),
              lon : this.selectedPosition.lng(),
              specieID : this.selSpecies?.value.id,
              raceID : this.selRaces?.value.ID,
              sizeID : this.selAnimalSize?.value.id
            }
            this.postAdvertisement.PostAdvertisement(adInfo).subscribe(data => {
              this.messageService.add({key: 'Toast', severity: 'info', summary: 'Anúncio criado com sucesso!'});
              this.router.navigate(['/my-advertisements']);
            });
          })
        });
    }
  }

  cancel(){
    this.location.back();
  }

  get adTitle(){
    return this.advertise.get('adTitle');
  }

  get selSpecies(){
    return this.advertise.get('selSpecies');
  }

  get selRaces(){
    return this.advertise.get('selRaces');
  }

  get adDescription(){
    return this.advertise.get('adDescription');
  }

  get adPhoto(){
    return this.advertise.get('adPhoto');
  }

  get selDistricts(){
    return this.advertise.get('selDistricts');
  }

  get selAnimalSize (){
    return this.advertise.get('selAnimalSize');
  }

  get isForAdoption(){
    return this.advertise.get('isForAdoption');
  }

  get isLost(){
    return this.advertise.get('isLost');
  }

  get adPrice(){
    return this.advertise.get('adPrice');
  }
}
