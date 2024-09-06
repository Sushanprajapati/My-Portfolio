import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'portfolio-website';

  downloadResume() {
    const link = document.createElement('a');
    link.setAttribute('href', 'assets/resume/resume_sushan_2024.pdf');
    link.setAttribute('download', 'Resume-Sushan.pdf');
    link.click();
  }
}
