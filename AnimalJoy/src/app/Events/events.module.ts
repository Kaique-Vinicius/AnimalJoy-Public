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
import {TooltipModule} from 'primeng/tooltip';

import {CommonModule} from "@angular/common";
import {CreateEventComponent} from "./create-event/create-event.component";
import {UpdateEventComponent} from "./update-event/update-event.component";
import { MyEventsComponent } from './my-events/my-events.component';
import { ViewEventComponent } from './view-event/view-event.component';
import {PaginatorModule} from "primeng/paginator";
import {CalendarModule} from 'primeng/calendar';
import { AddAnimalsToEventComponent } from './add-animals-to-event/add-animals-to-event.component';


@NgModule({
  declarations: [
    CreateEventComponent,
    UpdateEventComponent,
    MyEventsComponent,
    ViewEventComponent,
    AddAnimalsToEventComponent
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
    PaginatorModule,
    CalendarModule,
    TooltipModule
  ],
  exports: [
    CreateEventComponent,
    UpdateEventComponent,
    AddAnimalsToEventComponent,
    ViewEventComponent,
    MyEventsComponent
  ],
  providers: [
    MessageService
  ]
})
export class EventsModule {}
