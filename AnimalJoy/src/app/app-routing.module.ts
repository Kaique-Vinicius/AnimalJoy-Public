import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginPageComponent } from './authentication/login-page/login-page.component';
import { HomeComponent } from './shared/home/home.component';
import { ForgotPasswordPageComponent } from './authentication/forgot-password-page/forgot-password-page.component';
import { RegisterPageComponent } from './authentication/register-page/register-page.component';
import {UserPageComponent} from "./User_page/user-page/user-page.component";
import {UpdateUserInfoComponent} from "./User_page/update-user-info/update-user-info.component";
import {
  CreateNewAdvertisementComponent
} from "./Advertisement/create-new-advertisement/create-new-advertisement.component";
import { MyAdvertisementsComponent } from './Advertisement/my-advertisements/my-advertisements.component';
import {UpdateAdvertisementComponent} from "./Advertisement/update-advertisement/update-advertisement.component";
import {ViewAdvertisementComponent} from "./Advertisement/view-advertisement/view-advertisement.component";
import {PageNotFoundComponent} from "./shared/page-not-found/page-not-found.component";
import {AdoptionTabComponent} from "./Search_Tabs/adoption-tab/adoption-tab.component";
import {BuyTabComponent} from "./Search_Tabs/buy-tab/buy-tab.component";
import {MissingAnimalsTabComponent} from "./Search_Tabs/missing-animals-tab/missing-animals-tab.component";
import {EventsTabComponent} from "./Search_Tabs/events-tab/events-tab.component";
import {CreateEventComponent} from "./Events/create-event/create-event.component";
import {UpdateEventComponent} from "./Events/update-event/update-event.component";
import {MyEventsComponent} from "./Events/my-events/my-events.component";
import {ViewEventComponent} from "./Events/view-event/view-event.component";
import {AddAnimalsToEventComponent} from "./Events/add-animals-to-event/add-animals-to-event.component";
import {FavoritesComponent} from "./Favorites/favorites/favorites.component";
import {FavoriteEventsComponent} from "./Favorites/favorite-events/favorite-events.component";

const routes: Routes = [
  {path: '', component: HomeComponent},
  {path: 'login', component: LoginPageComponent},
  {path: 'register-user', component: RegisterPageComponent},
  {path: 'forgot-password', component: ForgotPasswordPageComponent},
  {path: 'user-page', component: UserPageComponent},
  {path: 'update-user-info', component: UpdateUserInfoComponent},
  {path: 'my-advertisements', component: MyAdvertisementsComponent},
  {path: 'create-advertisement', component: CreateNewAdvertisementComponent},
  {path: 'my-advertisements/update-advertisement/:advertisementId', component: UpdateAdvertisementComponent},
  {path: 'favorites', component : FavoritesComponent},
  {path: 'favorite-events', component : FavoriteEventsComponent},
  {path: 'advertisements/:advertisementId', component: ViewAdvertisementComponent},
  {path: 'adoption', component: AdoptionTabComponent},
  {path: 'buy', component: BuyTabComponent},
  {path: 'missing-animals', component: MissingAnimalsTabComponent},
  {path: 'events', component: EventsTabComponent},
  {path: 'create-new-event', component: CreateEventComponent},
  {path: 'my-events', component: MyEventsComponent},
  {path: 'add-animal-to-event/:eventId', component: AddAnimalsToEventComponent},
  {path: 'view-event/:id', component: ViewEventComponent},
  {path: 'my-events/update-event/:id', component: UpdateEventComponent},
  {path: '**', pathMatch: 'full', component: PageNotFoundComponent}
];

@NgModule({
  imports: [RouterModule.forRoot(routes, {scrollPositionRestoration: 'enabled'})],
  exports: [RouterModule]
})
export class AppRoutingModule { }
