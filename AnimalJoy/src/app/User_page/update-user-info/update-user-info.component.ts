import {Component, ElementRef, OnInit, ViewChild} from '@angular/core';
import {GetUserService} from "../../shared/services/User_Services/get-user.service";
import {UpdateUserService} from "../../shared/services/User_Services/update-user-service.service";
import {UpdateUserDTO} from "../../shared/services/User_Services/UpdateUserDTO";
import {MessageService} from "primeng/api";
import {Router} from "@angular/router";
import {FormBuilder, FormGroup, Validators} from "@angular/forms";
import {AngularFireStorage} from "@angular/fire/compat/storage";
import {AuthService} from "../../shared/services/auth.service";

@Component({
  selector: 'app-update-user-info',
  templateUrl: './update-user-info.component.html',
  styleUrls: ['./update-user-info.component.scss']
})
export class UpdateUserInfoComponent implements OnInit {

  @ViewChild("img") UserPhotoPreview!: ElementRef;

  photo : any;
  imgSrc: string = '../../../assets/usericon.png';
  selectedImg: any = null;
  userId!: number;
  update!: FormGroup;

  constructor(
    private getUser: GetUserService,
    private updateUser: UpdateUserService,
    private messageService: MessageService,
    private router: Router,
    private forms: FormBuilder,
    private afStorage: AngularFireStorage,
    private authServices : AuthService
  ) { }

  ngOnInit(): void {

    if(!this.authServices.isLoggedIn){
      this.router.navigate(['/login']);
    }

    this.update = this.forms.group({
      userName: ['', [Validators.required, Validators.maxLength(50)]],
      userEmail: ['', [Validators.required, Validators.email]],
      phoneNum: [''],
      userPhoto: ['']
    });

    this.getUser.getUser().subscribe(data => {
      if(data?.userImgUrl){
        this.UserPhotoPreview.nativeElement.src = data?.userImgUrl;
        this.userPhoto?.setValue(data.userImgUrl);
      }else{
        this.UserPhotoPreview.nativeElement.src = this.imgSrc;
        this.userPhoto?.setValue(this.imgSrc);
      }
      this.userName?.setValue(data?.userName);
      this.userEmail?.setValue(data?.userEmail);
      this.userId = data?.ID;
      if(data?.userPhoneNumber != null){
        this.phoneNum?.setValue(data?.userPhoneNumber);
      }else{
        this.phoneNum?.setValue('N/A');
      }
    })
  }

  updateUserInfo(){
    if(this.photo!=undefined){
      let filePath = `User/${this.photo?.name}_${new Date().getTime()}`;
      let fileRef = this.afStorage.ref(filePath);

      this.afStorage
        .upload(filePath, this.photo)
        .then(() => {
          fileRef.getDownloadURL().subscribe( (url) => {
            const userInfo : UpdateUserDTO = {
              Name : this.userName?.value,
              Email: this.userEmail?.value,
              PhoneNumber: this.phoneNum?.value.toString(),
              ImgUrl: url
            }
            this.updateUser.UpdateUserInfo(userInfo, this.userId).subscribe(() => {
              this.messageService.add({ key:'Toast', severity:'info', summary: 'Perfil atualizado com sucesso!'});
              this.router.navigate(['/user-page']);
            });
          })
        });
    }
    else{
      const userInfo : UpdateUserDTO = {
        Name : this.userName?.value,
        Email: this.userEmail?.value,
        PhoneNumber: this.phoneNum?.value.toString(),
        ImgUrl: this.userPhoto?.value
      }
      this.updateUser.UpdateUserInfo(userInfo, this.userId).subscribe(() => {
        this.messageService.add({ key:'Toast', severity:'info', summary: 'Perfil atualizado com sucesso!'});
        this.router.navigate(['/user-page']);
      });
    }
  }

  showPreview(e: Event){
    const target = e.target as HTMLInputElement;
    const files = target.files as FileList;
    const file = files.item(0);

    if(file){
      if(file.size/1024/1024 < 2 && file.type.split('/')[0] === 'image'){
        this.photo = file;
        let reader = new FileReader();
        reader.readAsDataURL(file);
        reader.onload = () => {
          this.UserPhotoPreview.nativeElement.src = reader.result;
        }
      }
    }
  }

  get userName(){
    return this.update.get('userName');
  }

  get userEmail(){
    return this.update.get('userEmail');
  }

  get phoneNum(){
    return this.update.get('phoneNum');
  }

  get userPhoto(){
    return this.update.get('userPhoto');
  }

}
