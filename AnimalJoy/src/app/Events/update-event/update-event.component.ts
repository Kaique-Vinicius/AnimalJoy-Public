import {Component, ElementRef, OnInit, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {AnimalService} from "../../shared/services/Animal_Services/animal.service";
import {SpeciesService} from "../../shared/services/Species_Service/species-services.service";
import {RaceService} from "../../shared/services/Race_Services/race-services.service";
import {ActivatedRoute, Router} from "@angular/router";
import {Location} from '@angular/common';
import { DistrictService } from 'src/app/shared/services/District_Services/district.service';
import {EventsService} from "../../shared/services/Events_Services/events.service";
import {AngularFireStorage} from "@angular/fire/compat/storage";
import {EventInfo} from "../../Models/Event";
import {MessageService} from "primeng/api";
import {GetUserService} from "../../shared/services/User_Services/get-user.service";
import {AuthService} from "../../shared/services/auth.service";

@Component({
  selector: 'app-update-event',
  templateUrl: './update-event.component.html',
  styleUrls: ['./update-event.component.scss']
})
export class UpdateEventComponent implements OnInit {

  @ViewChild("img") EventImage !: ElementRef;
  @ViewChild("gmap") gmap !: any;

  formGroup !: FormGroup;
  species : any = [];
  animalSize : any = [];
  infoWindow : any = [];
  overlays : any = [];
  options : any;
  selectedPosition : any;
  eventImage : any;
  userId!: number;
  eventId!: number;
  districts : any = [];
  formatedDate1!: number;
  formatedDate2!: Date;

  constructor(
    private formBuilder : FormBuilder,
    private animalService : AnimalService,
    private speciesService : SpeciesService,
    private raceService : RaceService,
    private activatedRoute : ActivatedRoute,
    private location : Location,
    private districtService: DistrictService,
    private eventServices:  EventsService,
    private afStorage : AngularFireStorage,
    private router : Router,
    private messageService : MessageService,
    private userService: GetUserService,
    private authServices : AuthService
  ) { }

  ngOnInit(): void {

    if(!this.authServices.isLoggedIn){
      this.router.navigate(['/login']);
    }

    this.activatedRoute.params.subscribe( params => {
      this.eventId = params['id'];
    });

    this.userService.getUser().subscribe(data => {
      this.userId = data.ID;
    });

    this.formGroup = this.formBuilder.group({
      eventTitle: ['', [Validators.required, Validators.maxLength(100)]],
      eventDescription: ['', [Validators.required, Validators.minLength(80), Validators.maxLength(500)]],
      eventPhoto: ['', [Validators.required]],
      eventDate: ['', [Validators.required]],
      eventDateEnd:  ['', [Validators.required]],
      selDistricts: ['', [Validators.required]],
      latitude : ['', [Validators.required]],
      longitude : ['', [Validators.required]]
    });

    this.districtService.GetDistrict().subscribe( data => {
      this.districts = data;
    });

    this.options = {
      center: {lat: 38.73196457785464, lng: -9.15777176216633},
      zoom: 12
    };

    this.infoWindow = new google.maps.InfoWindow();

    this.animalService.AnimalSize().subscribe( data => {
      this.animalSize = data;
    });

    this.eventServices.GetEventForUpdate(this.eventId).subscribe(data => {
      this.eventTitle?.setValue(data.eventName);
      this.eventDescription?.setValue(data.eventDescription);
      this.selDistricts?.setValue(this.districts.find((x:any) => x.districtName == data.districtName));
      this.eventDate?.setValue(new Date(data.eventDate));
      this.eventDateEnd?.setValue(new Date(data.eventDateEnd));
      this.latitude?.setValue(data.Latitude);
      this.longitude?.setValue(data.Longitude);
      this.gmap.map.setCenter(new google.maps.LatLng(data.Latitude, data.Longitude));
      this.gmap.map.panTo(new google.maps.LatLng(data.Latitude, data.Longitude));
      google.maps.event.trigger(this.gmap.map, "resize");
      this.overlays.push(new google.maps.Marker({
        position: {lat: data.Latitude, lng: data.Longitude}, title: data.eventName
      }));
      if(data?.eventFireStore_imgUrl){
        this.EventImage.nativeElement.src = data.eventFireStore_imgUrl;
        this.eventPhoto?.setValue(data.eventFireStore_imgUrl);
      }
    });


  }

  cancel(){
    this.location.back();
  }

  cleanMap(){
    this.overlays = [];
  }

  EventImagePreview(e : Event){
    const target = e.target as HTMLInputElement;
    const files = target.files as FileList;
    const file = files.item(0);

    if(file){
      if(file.size/1024/1024 < 2 && file.type.split('/')[0] === 'image'){
        this.eventImage = file;
        let reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => {
          this.EventImage.nativeElement.src = reader.result;
        }
      }
    }
  }

  handleMapClick(event:any){
    this.selectedPosition = event.latLng;
    this.overlays = [new google.maps.Marker({position: {lat: this.selectedPosition.lat(), lng: this.selectedPosition.lng()}})];
    this.latitude?.setValue(this.selectedPosition.lat());
    this.longitude?.setValue(this.selectedPosition.lng());
  }

  updateEvent(){
    if(this.eventImage != undefined){
      let filePath = `Events/${this.eventImage?.name}_${new Date().getTime()}`;
      let fileRef = this.afStorage.ref(filePath);
      this.afStorage
        .upload(filePath, this.eventImage)
        .then(() => {
          fileRef.getDownloadURL().subscribe( (url) => {
            const UpdateEventData : EventInfo = {
              eventName : this.eventTitle?.value,
              eventDescription : this.eventDescription?.value,
              eventFireStore_imgUrl : url,
              eventDate : this.eventDate?.value,
              eventDateEnd : this.eventDateEnd?.value,
              userID : this.userId,
              districtID : this.selDistricts?.value.id,
              lat: this.latitude?.value,
              lon: this.longitude?.value
            }
            this.eventServices.UpdateEvent(UpdateEventData, this.eventId).subscribe( () => {
              this.messageService.add({ key:'Toast', severity:'info', summary: 'Evento atualizado com sucesso.'});
              this.router.navigate(['/my-events']);
            })
          })
        })
    }
    else{
      const UpdateEventData : EventInfo = {
        eventName : this.eventTitle?.value,
        eventDescription : this.eventDescription?.value,
        eventFireStore_imgUrl : this.eventPhoto?.value,
        eventDate : this.eventDate?.value,
        eventDateEnd : this.eventDateEnd?.value,
        userID : this.userId,
        districtID : this.selDistricts?.value.id,
        lat: this.latitude?.value,
        lon: this.longitude?.value
      }
      this.eventServices.UpdateEvent(UpdateEventData, this.eventId).subscribe( () => {
        this.messageService.add({key: 'Toast', severity: 'info', summary: 'Anúncio atualizado com sucesso'});
        this.router.navigate(['/my-events']);
      })
    }
  }

  get eventTitle(){
    return this.formGroup.get('eventTitle');
  }

  get eventDescription(){
    return this.formGroup.get('eventDescription');
  }

  get eventPhoto(){
    return this.formGroup.get('eventPhoto');
  }

  get eventDate(){
    return this.formGroup.get('eventDate');
  }

  get eventDateEnd(){
    return this.formGroup.get('eventDateEnd');
  }

  get selDistricts(){
    return this.formGroup.get('selDistricts');
  }

  get latitude(){
    return this.formGroup.get('latitude');
  }

  get longitude(){
    return this.formGroup.get('longitude');
  }
}
