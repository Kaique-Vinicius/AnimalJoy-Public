import {Component, ElementRef, OnInit, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {Location} from '@angular/common';
import {SpeciesService} from "../../shared/services/Species_Service/species-services.service";
import {DistrictService} from "../../shared/services/District_Services/district.service";
import {GetUserService} from "../../shared/services/User_Services/get-user.service";
import {ActivatedRoute, Router} from '@angular/router';
import {RaceService} from "../../shared/services/Race_Services/race-services.service";
import {AdvertisementsService} from "../../shared/services/Advertisements_Services/advertisements-services.service";
import {AngularFireStorage} from "@angular/fire/compat/storage";
import {Advertisement} from "../../Models/Advertisement";
import {MessageService} from "primeng/api";
import {AnimalService} from "../../shared/services/Animal_Services/animal.service";
import {AuthService} from "../../shared/services/auth.service";

@Component({
  selector: 'app-update-advertisement',
  templateUrl: './update-advertisement.component.html',
  styleUrls: ['./update-advertisement.component.scss']
})
export class UpdateAdvertisementComponent implements OnInit {

  @ViewChild("img") AdImage !: ElementRef;
  @ViewChild("gmap") gmap !: any;

  updateAd!: FormGroup;
  species : any = [];
  adData : any;
  district: any = [];
  animalSize : any = [];
  userID !: number;
  adImage : any;
  options: any;
  races: any = [];
  overlays: any = [];
  selectedPosition : any;
  id !: number;
  map: any;
  imgSrc : string = '../../../assets/ad-image.png';

  constructor(
    private getSpecies : SpeciesService,
    private getDist : DistrictService,
    private getAnimalSize : AnimalService,
    private getUser: GetUserService,
    private location : Location,
    private forms: FormBuilder,
    private activatedRoute : ActivatedRoute,
    private getRace : RaceService,
    private afStorage: AngularFireStorage,
    private getAdData : AdvertisementsService,
    private messageService : MessageService,
    private router: Router,
    private authServices : AuthService
  ) { }

  ngOnInit(): void {

    if(!this.authServices.isLoggedIn){
      this.router.navigate(['/login']);
    }

    //GET ADVERTISEMENT ID
    this.activatedRoute.params.subscribe( params => {
      this.id = params['advertisementId'];
    });

    //LOAD MAP
    this.options = {
      center : {lat : 38.73196457785464, lng : -9.15777176216633},
      zoom : 12
    };

    //DEFINE FORMGROUP RULES
    this.updateAd = this.forms.group({
      adTitle : ['', [Validators.required, Validators.maxLength(50)]],
      selSpecies : ['', [Validators.required]],
      selRaces : ['', [Validators.required]],
      adDescription : ['', [Validators.required, Validators.minLength(40), Validators.maxLength(500)]],
      adPhoto: ['', [Validators.required]],
      selDistricts : ['', [Validators.required]],
      selAnimalSize : ['', [Validators.required]],
      isForAdoption : [''],
      isLost : [''],
      adPrice : ['', [Validators.min(0)]],
      latitude : ['', [Validators.required]],
      longitude : ['', [Validators.required]]
    });

    //GET SPECIES
    this.getSpecies.GetSpecies().subscribe( species => {
      this.species = species;
    });

    //GET DISTRICTS
    this.getDist.GetDistrict().subscribe( districts => {
      this.district = districts;
    });

    //GET ANIMAL SIZE
    this.getAnimalSize.AnimalSize().subscribe( animalSize => {
      this.animalSize = animalSize;
    });

    //GET CURRENT USER
    this.getUser.getUser().subscribe( user => {
      this.userID = user.ID;
    });

    //GET AD DATA
    this.getAdData.GetSelectedAdvertisement(this.id).subscribe( adData => {
      this.getRace.GetRace(adData.SpecieID).subscribe(data => {
        this.races = data;
        this.selRaces?.setValue(this.races.find((x:any) => x.RaceName == adData.RaceName));
      });
      this.adData = adData.RaceName;
      this.adTitle?.setValue(adData.adTitle);
      this.selSpecies?.setValue(this.species.find((x:any) => x.speciesName == adData.speciesName));
      this.adDescription?.setValue(adData.adDescription);
      this.selDistricts?.setValue(this.district.find((x:any) => x.districtName == adData.districtName));
      this.selAnimalSize?.setValue(this.animalSize.find((x:any) => x.size == adData.Size));
      this.isLost?.setValue(adData.isMissing);
      this.isForAdoption?.setValue(adData.isForAdoption);
      this.adPrice?.setValue(adData.adPrice);
      this.latitude?.setValue(adData.Latitude);
      this.longitude?.setValue(adData.Longitude);
      this.gmap.map.setCenter(new google.maps.LatLng(adData.Latitude, adData.Longitude));
      this.gmap.map.panTo(new google.maps.LatLng(adData.Latitude, adData.Longitude));
      google.maps.event.trigger(this.gmap.map, "resize");
      this.overlays.push(new google.maps.Marker({
        position: {lat: adData.Latitude, lng: adData.Longitude}, title: adData.adTitle
      }));
      if(adData?.ad_FireStore_imgUrl){
        this.AdImage.nativeElement.src = adData?.ad_FireStore_imgUrl;
        this.adPhoto?.setValue(adData.ad_FireStore_imgUrl);
      }
    });
  }

  showPreview(event : Event){
    const target = event.target as HTMLInputElement;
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

  //GET RACES OF SELECTED SPECIE
  getRaces(){
    this.getRace.GetRace(this.selSpecies?.value.id).subscribe(data => {
      this.races = data;
    });
  };

  //ADD NEW MAP MARKER
  handleMapClick(event:any){
    this.selectedPosition = event.latLng;
    this.overlays = [new google.maps.Marker({position: {lat: this.selectedPosition.lat(), lng: this.selectedPosition.lng()}})];
    this.latitude?.setValue(this.selectedPosition.lat());
    this.longitude?.setValue(this.selectedPosition.lng());
  };

  //CLEAR MARKERS
  cleanMap(){
    this.overlays = [];
  };

  //CANCEL MODIFICATIONS
  cancel(){
    this.location.back();
  }

  UpdateAd(){
      if(this.adImage != undefined){
        let filePath = `Advertisements/${this.adImage?.name}_${new Date().getTime()}`;
        let fileRef = this.afStorage.ref(filePath);

        if(this.isForAdoption?.value == true){
          this.adPrice?.setValue(0)
        }
        if(this.isLost?.value == true){
          this.adPrice?.setValue(0)
        }

        this.afStorage
          .upload(filePath, this.adImage)
          .then( () =>  {
            fileRef.getDownloadURL().subscribe( (url) => {
              const updateAdvertData : Advertisement = {
                adTitle : this.adTitle?.value,
                adDescription : this.adDescription?.value,
                adPrice : this.adPrice?.value,
                ad_FireStore_imgUrl : url,
                isForAdoption: this.isForAdoption?.value,
                isMissing : this.isLost?.value,
                districtID : this.selDistricts?.value.id,
                userID : this.userID,
                lat : this.latitude?.value,
                lon : this.longitude?.value,
                specieID : this.selSpecies?.value.id,
                raceID : this.selRaces?.value.ID,
                sizeID : this.selAnimalSize?.value.id
              }
              this.getAdData.UpdateAdvertisement(updateAdvertData, this.id).subscribe( () => {
                this.messageService.add({ key:'Toast', severity:'info', summary: 'Anúncio atualizado com sucesso.'});
                this.router.navigate(['/my-advertisements']);
              })
            })
          })
      }
      else{
        if(this.isForAdoption?.value == true){
          this.adPrice?.setValue(0)
        }
        if(this.isLost?.value == true){
          this.adPrice?.setValue(0)
        }

        const updateAdvertData : Advertisement = {
          adTitle : this.adTitle?.value,
          adDescription : this.adDescription?.value,
          adPrice : this.adPrice?.value,
          ad_FireStore_imgUrl : this.adPhoto?.value,
          isForAdoption: this.isForAdoption?.value,
          isMissing : this.isLost?.value,
          districtID : this.selDistricts?.value.id,
          userID : this.userID,
          lat : this.latitude?.value,
          lon : this.longitude?.value,
          specieID : this.selSpecies?.value.id,
          raceID : this.selRaces?.value.ID,
          sizeID : this.selAnimalSize?.value.id
        }
        this.getAdData.UpdateAdvertisement(updateAdvertData, this.id).subscribe( () => {
          this.messageService.add({key: 'Toast', severity: 'info', summary: 'Anúncio atualizado com sucesso'});
          this.router.navigate(['/my-advertisements']);
        })
      }
  }

  get adTitle(){
    return this.updateAd.get('adTitle');
  };

  get selSpecies(){
    return this.updateAd.get('selSpecies');
  };

  get selRaces(){
    return this.updateAd.get('selRaces');
  };

  get adDescription(){
    return this.updateAd.get('adDescription');
  };

  get adPhoto(){
    return this.updateAd.get('adPhoto');
  };

  get selDistricts(){
    return this.updateAd.get('selDistricts');
  };

  get selAnimalSize(){
    return this.updateAd.get('selAnimalSize');
  };

  get isForAdoption(){
    return this.updateAd.get('isForAdoption');
  };

  get isLost(){
    return this.updateAd.get('isLost');
  };

  get adPrice(){
    return this.updateAd.get('adPrice');
  };

  get latitude(){
    return this.updateAd.get('latitude');
  }

  get longitude(){
    return this.updateAd.get('longitude');
  }
}
