import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-portfolio',
  templateUrl: './portfolio.component.html',
  styleUrls: ['./portfolio.component.scss']
})
export class PortfolioComponent implements OnInit {
  cards = [
    {
      title: 'Project 1',
      description: 'This application is a homepage for one of the College, providing a comprehensive overview of the institution.',
      imageUrl: 'assets/images/pentagon.jpg',
      pageUrl: 'assets/webpages/College/index.html',
      repoUrl: 'https://gitlab.com/single-page-web-designs/mobile-first-application'
    },
    {
      title: 'Project 2',
      description: 'Discover Bardiya: A comprehensive travel website showcasing the natural beauty and wildlife of Bardiya, ' +
        'Nepal.',
      imageUrl: 'assets/images/bardiya.jpg',
      pageUrl: 'assets/webpages/Bardiya/bardiya.html',
      repoUrl: 'https://gitlab.com/single-page-web-designs/mobile-first-application-2'
    },
    {
      title: 'Project 3',
      description: 'Application for Sports Services, offering information about the services provided by the business.',
      imageUrl: 'assets/images/sport.jpg',
      pageUrl: 'assets/webpages/Sports/sports.html',
      repoUrl: 'https://gitlab.com/single-page-web-designs/sports-performance-services'
    },
    {
      title: 'Project 4',
      description: 'Early Bootstrap Days. Started with Bootstrap 3 to get hands dirty with responsive web application.',
      imageUrl: 'assets/images/bootstrap.jpg',
      pageUrl: 'assets/webpages/Solid/bootstrap.html',
      repoUrl: 'https://gitlab.com/single-page-web-designs/getting-started-with-bootstrap'
    },
    {
      title: 'Project 5',
      description: 'Single Page Application for medical institution adpoting mobile first approach.',
      imageUrl: 'assets/images/medical.jpg',
      pageUrl: 'assets/webpages/Medical/medical.html',
      repoUrl: 'https://gitlab.com/single-page-web-designs/medilab'
    }
  ];
  constructor() { }

  ngOnInit(): void {
  }

}
