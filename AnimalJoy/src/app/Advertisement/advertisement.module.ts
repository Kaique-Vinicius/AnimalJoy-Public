import { NgModule } from '@angular/core';

import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { MessageService } from 'primeng/api';
import {HttpClientModule} from "@angular/common/http";
import {MenubarModule} from "primeng/menubar";
import {AvatarModule} from "primeng/avatar";
import {TabViewModule} from "primeng/tabview";
import {InputTextModule} from "primeng/inputtext";
import {BrowserAnimationsModule} from "@angular/platform-browser/animations";
import {ButtonModule} from "primeng/button";
import {ListboxModule} from "primeng/listbox";
import {MultiSelectModule} from "primeng/multiselect";
import {FormsModule, ReactiveFormsModule} from "@angular/forms";
import {SlideMenuModule} from "primeng/slidemenu";
import {CardModule} from "primeng/card";
import {DividerModule} from "primeng/divider";
import {CascadeSelectModule} from 'primeng/cascadeselect';
import {DropdownModule} from 'primeng/dropdown';
import {InputTextareaModule} from 'primeng/inputtextarea';
import {GMapModule} from 'primeng/gmap';
import {CheckboxModule} from 'primeng/checkbox';
import {ImageModule} from 'primeng/image';
import {PaginatorModule} from 'primeng/paginator';

import {CreateNewAdvertisementComponent} from "./create-new-advertisement/create-new-advertisement.component";
import { MyAdvertisementsComponent } from './my-advertisements/my-advertisements.component';
import { UpdateAdvertisementComponent } from './update-advertisement/update-advertisement.component';
import { ViewAdvertisementComponent } from './view-advertisement/view-advertisement.component';
import {CommonModule} from "@angular/common";

@NgModule({
  declarations: [
    CreateNewAdvertisementComponent,
    MyAdvertisementsComponent,
    UpdateAdvertisementComponent,
    ViewAdvertisementComponent
  ],
  imports: [
    CommonModule,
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
    HttpClientModule,
    CascadeSelectModule,
    ReactiveFormsModule,
    InputTextareaModule,
    DropdownModule,
    GMapModule,
    CheckboxModule,
    ImageModule,
    PaginatorModule
  ],
  exports: [
    CreateNewAdvertisementComponent,
    MyAdvertisementsComponent,
    UpdateAdvertisementComponent,
    ViewAdvertisementComponent
  ],
  providers: [
    MessageService
  ]
})
export class AdvertisementModule {}
