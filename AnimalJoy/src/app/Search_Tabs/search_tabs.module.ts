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
import {CommonModule} from "@angular/common";
import { AdoptionTabComponent } from './adoption-tab/adoption-tab.component';
import { BuyTabComponent } from './buy-tab/buy-tab.component';
import { MissingAnimalsTabComponent } from './missing-animals-tab/missing-animals-tab.component';
import { EventsTabComponent } from './events-tab/events-tab.component';
import {SidebarModule} from 'primeng/sidebar';
import {PaginatorModule} from 'primeng/paginator';

@NgModule({
  declarations: [
    AdoptionTabComponent,
    BuyTabComponent,
    MissingAnimalsTabComponent,
    EventsTabComponent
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
    SidebarModule,
    PaginatorModule
  ],
  exports: [
    AdoptionTabComponent,
    BuyTabComponent,
    MissingAnimalsTabComponent,
    EventsTabComponent
  ],
  providers: [
    MessageService
  ]
})
export class SearchTabsModule {}
