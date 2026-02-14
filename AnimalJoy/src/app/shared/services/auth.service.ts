import { Injectable, NgZone } from '@angular/core';
import  User = firebase.User;
import { AngularFireAuth } from '@angular/fire/compat/auth';
import { Router } from '@angular/router';
import firebase from 'firebase/compat';
import {sendEmailVerification} from "@angular/fire/auth";
import { MessageService } from 'primeng/api';
import {UserData} from './user'

@Injectable({
  providedIn: 'root'
})
export class AuthService{

  userData: any;

  constructor(
    public afAuth: AngularFireAuth,
    public router: Router,
    public ngZone: NgZone,
    public messageService : MessageService
  ) {

    this.afAuth.authState.subscribe(user => {
      if (user) {
        this.userData = user;
        localStorage.setItem('user', JSON.stringify(this.userData));
        JSON.parse(<string>localStorage.getItem('user'));
      }else{
        // @ts-ignore
        localStorage.setItem('user', null);
        JSON.parse(<string>localStorage.getItem('user'));
      }
    })
  }

  SignIn(email:string, password:string) {
    return this.afAuth.signInWithEmailAndPassword(email, password)
      .then((result) => {
        this.ngZone.run(() => {
          if(result.user?.emailVerified == false){
            this.afAuth.signOut().then(() =>{
              localStorage.removeItem('user');
              this.messageService.add({ key:'Toast', severity:'error', summary:'Verifique seu e-mail', detail:'Por-favor verifique o e-mail.'});
              this.router.navigate(['/login']);
            })
          }else{
            this.router.navigate(['']);
          }
        });
      }).catch((error) => {
        throw error;
      })
  }

  SignUp(email: string, password: string) {
    return this.afAuth.createUserWithEmailAndPassword(email, password)
      .then((result) => {
        this.afAuth.signOut();
        if(result.user != null){
          this.SendVerificationMail(result.user);
        }
        return result.user
      }).catch((error) => {
        throw  error;
      })
  }

  SendVerificationMail(user : User) {
    return sendEmailVerification(user)
  }

  ForgotPassword(passwordResetEmail: string) {
    return this.afAuth.sendPasswordResetEmail(passwordResetEmail)
    .then(() => {
    }).catch((error) => {
      window.alert(error)
    })
  }

  get isLoggedIn(): boolean {
    const user = JSON.parse(<string>localStorage.getItem('user'));
    return (user !== null && user.emailVerified !== false) ? true : false;
  }


  SignOut() {
    return this.afAuth.signOut().then(() => {
      localStorage.removeItem('user');
      this.router.navigate(['login']);
    })
  }

}
