import { Component, OnInit } from '@angular/core';
import {GetUserService} from "../../shared/services/User_Services/get-user.service";
import {Location} from '@angular/common';
import {AuthService} from "../../shared/services/auth.service";
import {Router} from "@angular/router";

@Component({
  selector: 'app-user-page',
  templateUrl: './user-page.component.html',
  styleUrls: ['./user-page.component.scss']
})
export class UserPageComponent implements OnInit {

  ImgSrc : string = '../../../assets/usericon.png';

  userName : any;
  userEmail: any;
  userPhone: any;

  constructor(
    public getUser : GetUserService, public location: Location,
    private authServices : AuthService,
    private router : Router
  ) { }

  ngOnInit(): void {

    if(!this.authServices.isLoggedIn){
      this.router.navigate(['/login']);
    }

    this.getUser.getUser().subscribe(data => {
      this.userName = data?.userName;
      this.userEmail = data?.userEmail;
      this.ImgSrc = data?.userImgUrl;
      if(data?.userPhoneNumber != null){
        this.userPhone = data?.userPhoneNumber;
      }
      else{
        this.userPhone = "N/A";
      }
    })
  }

}
