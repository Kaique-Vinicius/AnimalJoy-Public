import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

//Modules + PrimeNG Modules
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { SharedModule } from './shared/shared.module';
import {InputTextModule} from 'primeng/inputtext';
import { AuthenticationModule } from './authentication/authentication.module';
import {AdvertisementModule} from "./Advertisement/advertisement.module";
import {SearchTabsModule} from "./Search_Tabs/search_tabs.module";
import {UserModule} from "./User_page/user.module";

// Firebase services + enviroment module
import { AngularFireModule } from "@angular/fire/compat";
import { AngularFireAuthModule } from "@angular/fire/compat/auth";
import { AngularFirestoreModule } from '@angular/fire/compat/firestore';
import { environment } from '../environments/environment';
import { ToastModule } from 'primeng/toast';
import { AuthService } from './shared/services/auth.service';
import { CreateEventComponent } from './Events/create-event/create-event.component';
import { UpdateEventComponent } from './Events/update-event/update-event.component';
import {EventsModule} from "./Events/events.module";
import { FavoritesComponent } from './Favorites/favorites/favorites.component';
import {FavoritesModule} from "./Favorites/favorites.module";

@NgModule({
  declarations: [
    AppComponent,
  ],
  imports: [
    BrowserModule,
    SharedModule,
    AuthenticationModule,
    AdvertisementModule,
    UserModule,
    AppRoutingModule,
    InputTextModule,
    AngularFireModule.initializeApp(environment.firebase),
    AngularFireAuthModule,
    AngularFirestoreModule,
    ToastModule,
    SearchTabsModule,
    EventsModule,
    FavoritesModule
  ],
  providers: [AuthService],
  bootstrap: [AppComponent]
})
export class AppModule { }
