import {ChangeDetectorRef, Component, OnInit} from '@angular/core';
import {animate, query, stagger, style, transition, trigger} from "@angular/animations";

@Component({
  selector: 'app-portfolio',
  templateUrl: './portfolio.component.html',
  styleUrls: ['./portfolio.component.scss'],
  animations: [
    trigger('cardAnimation', [
      transition('* => *', [
        query(':enter', [
          style({ opacity: 0, transform: 'translateY(20px)' }),
          stagger(60, [
            animate('600ms ease-out', style({ opacity: 1, transform: 'translateY(0)' }))
          ])
        ], { optional: true })
      ])
    ])
  ]
})

export class PortfolioComponent implements OnInit {
  cards = [
    {
      title: 'EW Team Management',
      description: 'Provide an easy, automated way to divide your players based on their position and estimated ratings',
      imageUrl: 'assets/images/ew_logo.png',
      pageUrl: 'https://ew-team-manager.onrender.com',
      repoUrl: 'https://gitlab.com/angular-and-java-spring-boot/ew-team-manager',
      filterType: 'frontend',
      visible: true
    },
    {
      title: 'Pentagon College',
      description: 'This application is a homepage for one of the College, providing a comprehensive overview of the institution.',
      imageUrl: 'assets/images/pentagon.jpg',
      pageUrl: 'assets/webpages/College/index.html',
      repoUrl: 'https://gitlab.com/single-page-web-designs/mobile-first-application',
      filterType: 'frontend',
      visible: true
    },
    {
      title: 'Bardiya National Park',
      description: 'Discover Bardiya: A comprehensive travel website showcasing the natural beauty and wildlife of Bardiya, ' +
        'Nepal.',
      imageUrl: 'assets/images/bardiya.jpg',
      pageUrl: 'assets/webpages/Bardiya/bardiya.html',
      repoUrl: 'https://gitlab.com/single-page-web-designs/mobile-first-application-2',
      filterType: 'frontend',
      visible: true
    },
    {
      title: 'Sports UI',
      description: 'Application for Sports Services, offering information about the services provided by the business.',
      imageUrl: 'assets/images/sport.jpg',
      pageUrl: 'assets/webpages/Sports/sports.html',
      repoUrl: 'https://gitlab.com/single-page-web-designs/sports-performance-services',
      filterType: 'frontend',
      visible: true
    },
    {
      title: 'Bootstrap 3',
      description: 'Early Bootstrap Days. Started with Bootstrap 3 to get hands dirty with responsive web application.',
      imageUrl: 'assets/images/bootstrap.jpg',
      pageUrl: 'assets/webpages/Solid/bootstrap.html',
      repoUrl: 'https://gitlab.com/single-page-web-designs/getting-started-with-bootstrap',
      filterType: 'frontend',
      visible: true
    },
    {
      title: 'Hospital UI',
      description: 'Single Page Application for medical institution adopting mobile first approach.',
      imageUrl: 'assets/images/medical.jpg',
      pageUrl: 'assets/webpages/Medical/medical.html',
      repoUrl: 'https://gitlab.com/single-page-web-designs/medilab',
      filterType: 'frontend',
      visible: true
    },
    {
      title: 'Login UI',
      description: 'Login UI integrated with JWT. Made use of reactive form with strong validation',
      imageUrl: 'assets/images/login.png',
      pageUrl: 'https://e-commerce-frontend-jj1w.onrender.com',
      repoUrl: 'https://gitlab.com/angular-and-java-spring-boot/e-commerce-frontend',
      filterType: 'frontend',
      visible: true
    },
    {
      title: 'JWT Authentication',
      description: 'JWT authentication and authorization mechanism applicable for any login system.',
      imageUrl: 'assets/images/jwt.jpg',
      pageUrl: 'https://e-commerce-frontend-jj1w.onrender.com',
      repoUrl: 'https://gitlab.com/angular-and-java-spring-boot/backend-base',
      filterType: 'backend',
      visible: true
    },
    {
      title: 'My Portfolio',
      description: 'Mobile first responsive UI showing my personal portfolio website integrated with option ' +
        'for dark theme.',
      imageUrl: 'assets/images/portfolio.jpg',
      pageUrl: 'https://devsushan.onrender.com',
      repoUrl: 'https://gitlab.com/angular-and-java-spring-boot/my-portfolio',
      filterType: 'frontend',
      visible: true
    },
    {
      title: 'Simple Email Sender',
      description: 'Automated email sender for any frontend application (provided: message and destination email).',
      imageUrl: 'assets/images/email.jpg',
      pageUrl: 'https://devsushan.onrender.com/contact',
      repoUrl: 'https://gitlab.com/angular-and-java-spring-boot/simple-email-sender',
      filterType: 'backend',
      visible: true
    }
  ];

  // Filtered list of cards
  private _filteredProjects: any[] = [];
  activeTab: string = 'all';

  constructor(private changeDetectorRef: ChangeDetectorRef) { }

  ngOnInit(): void {
    this.filteredProjects = [...this.cards];
  }

  get filteredProjects(): any[] {
    return this._filteredProjects;
  }

  set filteredProjects(value: any[]) {
    this._filteredProjects = value;
    // Trigger change detection to run the animation
    this.changeDetectorRef.detectChanges();
  }

  filterCards(filterType: string) {
    this.activeTab = filterType;
    this.filteredProjects = [];
    this.changeDetectorRef.detectChanges();

    setTimeout(() => {
      this.filteredProjects = this.cards?.map(project => ({
        ...project,
        visible: project?.filterType === filterType || filterType === 'all'
      }));
    }, 0);
  }
}
