import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from '../app-routing.module';
import { NavbarComponent } from './navbar/navbar.component';
import { HomeComponent } from './home/home.component';
import { FooterComponent } from './footer/footer.component';
import { FormsModule } from '@angular/forms'

import {AvatarModule} from 'primeng/avatar';
import {AvatarGroupModule} from 'primeng/avatargroup';
import {BrowserAnimationsModule} from '@angular/platform-browser/animations'
import {InputTextModule} from 'primeng/inputtext';
import {TabViewModule} from 'primeng/tabview';
import {MenubarModule} from 'primeng/menubar';
import {ButtonModule} from 'primeng/button';
import {ListboxModule} from 'primeng/listbox';
import {MultiSelectModule} from 'primeng/multiselect';
import {SlideMenuModule} from 'primeng/slidemenu';
import {CardModule} from 'primeng/card';
import {DividerModule} from 'primeng/divider';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { MessageService } from 'primeng/api';
import {HttpClientModule} from "@angular/common/http";
import { PageNotFoundComponent } from './page-not-found/page-not-found.component';

@NgModule({
  declarations: [
    NavbarComponent,
    HomeComponent,
    FooterComponent,
    PageNotFoundComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    MenubarModule,
    AvatarModule,
    TabViewModule,
    InputTextModule,
    BrowserAnimationsModule,
    ButtonModule,
    ListboxModule,
    FontAwesomeModule,
    MultiSelectModule,
    FormsModule,
    SlideMenuModule,
    CardModule,
    DividerModule,
    HttpClientModule
  ],
  exports:[
    NavbarComponent,
    HomeComponent,
    FooterComponent,
    AvatarGroupModule,
    PageNotFoundComponent
  ],
  providers: [MessageService],
  bootstrap: []
})
export class SharedModule { }
