import {ChangeDetectorRef, Component, HostBinding, ViewChild} from '@angular/core';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { Observable } from 'rxjs';
import { map, shareReplay } from 'rxjs/operators';
import {FormControl} from "@angular/forms";
import {OverlayContainer} from "@angular/cdk/overlay";
import {NavigationEnd, Router} from "@angular/router";
import {MatSidenav} from "@angular/material/sidenav";

@Component({
  selector: 'app-navigation',
  templateUrl: './navigation.component.html',
  styleUrls: ['./navigation.component.scss']
})
export class NavigationComponent {
  @ViewChild('drawer') sideNav!: MatSidenav;

  themeToggler: FormControl = new FormControl(false);
  @HostBinding('class') className = 'theme-light';
  darkClass = 'theme-dark';
  lightClass = 'theme-light';
  activeTab: string = 'about';
  currentRoute: string = 'about';
  currentYear: number = new Date().getFullYear();
  name: string = 'Sushan Prajapati';

  isHandset$: Observable<boolean> = this.breakpointObserver.observe(Breakpoints.Handset)
    .pipe(
      map(result => result.matches),
      shareReplay() // optimization operator. ensures that the value is cached and new
                    // subscribers don't have to subscribe the observer again and again
    );

  constructor(private breakpointObserver: BreakpointObserver,
              private overlay: OverlayContainer,
              private cdr: ChangeDetectorRef,
              private router: Router) {}

  ngOnInit() {
    this.cdr.detectChanges();
    this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd) {
        this.activeTab = event.urlAfterRedirects.slice(1, event.urlAfterRedirects.length);
      }
    });
    this.themeToggler.valueChanges.subscribe((currentMode) => {
      this.className = currentMode ? this.darkClass : this.lightClass;

      if (currentMode) {
        this.overlay.getContainerElement().classList.add(this.darkClass);
      } else {
        this.overlay.getContainerElement().classList.remove(this.darkClass);
      }
    })
  }

  setActiveTab(tabValue: string) {
    this.activeTab = tabValue;
    this.router.navigate([tabValue]);
    if (this.sideNav?.mode === 'over') {
      this.sideNav.close();
    }
  }
}
