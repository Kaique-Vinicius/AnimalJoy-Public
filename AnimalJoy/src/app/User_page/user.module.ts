import { NgModule } from '@angular/core';
import {CommonModule} from "@angular/common";
import { AppRoutingModule } from '../app-routing.module';
import {FormsModule, ReactiveFormsModule} from '@angular/forms'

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
import {UserPageComponent} from "./user-page/user-page.component";
import { UpdateUserInfoComponent } from './update-user-info/update-user-info.component';



@NgModule({
  declarations: [
    UserPageComponent,
    UpdateUserInfoComponent
  ],
    imports: [
        CommonModule,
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
        ReactiveFormsModule
    ],
  exports:[
    UserPageComponent,
    AvatarGroupModule,
    UpdateUserInfoComponent
  ],
  providers: [MessageService],
  bootstrap: []
})
export class UserModule { }
