import {Component, ElementRef, OnInit, ViewChild} from '@angular/core';
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {Location} from '@angular/common';
import { DistrictService } from 'src/app/shared/services/District_Services/district.service';
import {AngularFireStorage} from "@angular/fire/compat/storage";
import {EventInfo} from "../../Models/Event";
import { GetUserService } from 'src/app/shared/services/User_Services/get-user.service';
import {EventsService} from "../../shared/services/Events_Services/events.service";
import {MessageService} from "primeng/api";
import {Router} from "@angular/router";
import {AuthService} from "../../shared/services/auth.service";

@Component({
  selector: 'app-create-event',
  templateUrl: './create-event.component.html',
  styleUrls: ['./create-event.component.scss']
})
export class CreateEventComponent implements OnInit {

  @ViewChild("img") EventImage !: ElementRef;

  event!:FormGroup;
  options: any;
  infoWindow: any;
  overlays: any = [];
  value!: Date;
  districts : any = [];
  selectedPosition: any;
  eventImage: any;
  userId!: number;

  constructor(
    private form: FormBuilder,
    private location : Location,
    private districtService: DistrictService,
    private afStorage: AngularFireStorage,
    private userServices : GetUserService,
    private eventServices : EventsService,
    private messageService: MessageService,
    private router : Router,
    private authServices : AuthService
  ) { }

  ngOnInit(): void {

    if(!this.authServices.isLoggedIn){
      this.router.navigate(['/login']);
    }

    this.event = this.form.group({
      eventTitle: ['', [Validators.required, Validators.maxLength(50)]],
      eventDescription: ['', [Validators.required, Validators.minLength(80), Validators.maxLength(500)]],
      eventPhoto: ['', [Validators.required]],
      eventDate: ['', [Validators.required]],
      eventDateEnd: ['', [Validators.required]],
      selDistricts: ['', [Validators.required]]
    });

    this.options = {
      center: {lat: 38.73196457785464, lng: -9.15777176216633},
      zoom: 12
    };

    this.infoWindow = new google.maps.InfoWindow();

    //GET DISTRICTS
    this.districtService.GetDistrict().subscribe( data => {
      this.districts = data;
    })

    //GET USER ID
    this.userServices.getUser().subscribe( data => {
      this.userId = data.ID;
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
  }

  createEvent(){
    if(this.eventImage != undefined){
      let filePath = `Events/${this.eventImage?.name}_${new Date().getTime()}`;
      let fileRef = this.afStorage.ref(filePath);

      this.afStorage
        .upload(filePath, this.eventImage)
        .then( () => {
          fileRef.getDownloadURL().subscribe( (url) => {
            const eventInfo : EventInfo = {
              eventName : this.eventTitle?.value,
              eventDescription : this.eventDescription?.value,
              eventFireStore_imgUrl : url,
              userID : this.userId,
              eventDate : this.eventDate?.value,
              eventDateEnd : this.eventDateEnd?.value,
              districtID : this.selDistricts?.value.id,
              lon : this.selectedPosition.lng(),
              lat : this.selectedPosition.lat()
            }
            this.eventServices.PostNewEvent(eventInfo).subscribe(() => {
              this.messageService.add({ key:'Toast', severity:'info', summary: 'Evento criado com sucesso !'});
              this.router.navigate(['/my-events']);
            })
          })
        })
    }
  }

  get eventTitle(){
    return this.event.get('eventTitle');
  }

  get eventDescription(){
    return this.event.get('eventDescription');
  }

  get eventPhoto(){
    return this.event.get('eventPhoto');
  }

  get eventDate(){
    return this.event.get('eventDate');
  }

  get eventDateEnd(){
    return this.event.get('eventDateEnd');
  }

  get selDistricts(){
    return this.event.get('selDistricts');
  }
}
