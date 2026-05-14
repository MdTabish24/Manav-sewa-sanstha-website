import { Routes } from '@angular/router';

import { AboutComponent } from './pages/about/about.component';
import { ContactComponent } from './pages/contact/contact.component';
import { DonateComponent } from './pages/donate/donate.component';
import { HomeComponent } from './pages/home/home.component';
import { ImpactComponent } from './pages/impact/impact.component';
import { ProgramsComponent } from './pages/programs/programs.component';

export const routes: Routes = [
  {
    path: '',
    component: HomeComponent,
    title: 'Manav Seva Sanstha - Empowering Lives Through Skill Development'
  },
  {
    path: 'about',
    component: AboutComponent,
    title: 'About Us - Manav Seva Sanstha | Empowering Communities Since 2014'
  },
  {
    path: 'programs',
    component: ProgramsComponent,
    title: 'Our Programs - Manav Seva Sanstha | Government Schemes & CSR Initiatives'
  },
  {
    path: 'impact',
    component: ImpactComponent,
    title: 'Our Impact - Manav Seva Sanstha | Transforming Lives Through Skill Development'
  },
  {
    path: 'contact',
    component: ContactComponent,
    title: 'Contact Us - Manav Seva Sanstha | Get In Touch for Partnership & Inquiries'
  },
  {
    path: 'donate',
    component: DonateComponent,
    title: 'Donate - Manav Seva Sanstha | Support Skill Development & Save Tax'
  },
  {
    path: '**',
    redirectTo: ''
  }
];
