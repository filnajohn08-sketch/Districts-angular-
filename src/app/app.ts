import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, RouterLink],
  template: `
    <nav class="navbar">
      <a routerLink="/">Home</a>
      <a routerLink="/districts">Districts</a>
      <a routerLink="/contact">Contact</a>
    </nav>
    <div style="padding: 20px;">
      <router-outlet></router-outlet>
    </div>
  `,
  styles: [`
    .navbar {
      background-color: #007bff;
      display: flex;
    }
    .navbar a {
      flex: 1; /* equal width for all links */
      text-align: center; /* center text inside each link */
      padding: 10px 0;
      color: white;
      text-decoration: none;
      font-weight: bold;
      border-right: 1px solid rgba(255,255,255,0.3); /* divider line */
    }
    .navbar a:last-child {
      border-right: none; /* remove line for last item */
    }
    .navbar a:hover {
      background-color: #0056b3;
    }
  `]
})
export class AppComponent {}
