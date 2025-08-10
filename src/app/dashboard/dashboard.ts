import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-dashboard',
    imports: [RouterOutlet,CommonModule,RouterLink],

  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard {
   isMenuOpen = false;
   constructor(private router: Router) {}



  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }

    goToDashboard() {
    this.router.navigate(['/get']); // ✅ This will now work
  }


 
}
