import { Routes } from '@angular/router';
import { HomeComponent } from './home/home';
import { DistrictsComponent } from './districts/districts';
import { ContactComponent } from './contact/contact';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'districts', component: DistrictsComponent },
  { path: 'contact', component: ContactComponent }
];
