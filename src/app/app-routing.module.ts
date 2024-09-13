import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import {RouterModule, Routes} from "@angular/router";
import {AboutMeComponent} from "./about-me/about-me.component";
import {PortfolioComponent} from "./portfolio/portfolio.component";
import {ContactComponent} from "./contact/contact.component";
import {ResumeComponent} from "./resume/resume.component";

const routes: Routes = [
  // { path: 'home', component: NavigationComponent},
  { path: 'about', component: AboutMeComponent},
  { path: 'portfolio', component: PortfolioComponent},
  { path: 'resume', component: ResumeComponent},
  { path: 'contact', component: ContactComponent},

  { path: '', redirectTo: '/about', pathMatch: 'full'}, // Redirect to 'about' by default
  { path: '**', redirectTo: '/about' }  // Redirect to 'about' to handle 404
];

@NgModule({
  declarations: [],
  imports: [
    CommonModule, RouterModule.forRoot(routes)
  ]
})
export class AppRoutingModule { }
