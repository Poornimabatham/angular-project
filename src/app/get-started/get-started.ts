import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Component, inject, OnInit } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-get-started',
  standalone: true,
    imports: [RouterOutlet,CommonModule,RouterLink],
  templateUrl: './get-started.html',
  styleUrls: ['./get-started.css'] // ✅ plural
})
export class GetStarted implements OnInit {
  isMenuOpen = false;

  http = inject(HttpClient);
  userlist: any[] = [];
   constructor(private router: Router) {}

  toggleMenu() {
    this.isMenuOpen = !this.isMenuOpen;
  }

  ngOnInit() { // ✅ Correct hook
    this.getUser();
  }

  getUser() {
    this.http.get('https://dummyjson.com/products')
      .subscribe((res: any) => {
        this.userlist = res.products; // ✅ just first 12 items
        console.log(this.userlist,"userlisrt")
      });
  }

  goToMore() {
    this.router.navigate(['/more'])
  }
}
