import { CommonModule } from '@angular/common';
import { Component, HostListener } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink, Router } from '@angular/router';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, FormsModule, CommonModule],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})

export class HeaderComponent {
  searchQuery: string = '';
  searchResults: string[] = [];

  // List of valid paths
  validPaths: string[] = [
    'business',
    'business/technical-docs',
    'business/videos',
    'business/certification',
    'business/certification/basic',
    'business/certification/intermediate',
    'business/certification/expert',
    'business/book-of-stories',
    'contribute',
    'discuss',
    'stories',
    'skills',
    'smeconnect',
    'login'
  ];

  constructor(private router: Router) { }

  // Called on input change
  onSearchInput() {
    const query = this.searchQuery.trim().toLowerCase();
    this.searchResults = this.validPaths.filter(path =>
      path.toLowerCase().includes(query)
    );
  }

  // Called on form submit
  onSearch() {
    const query = this.searchQuery.trim().toLowerCase();
    const matchedPath = this.validPaths.find(path =>
      path.toLowerCase() === query
    );

    if (matchedPath) {
      this.navigateTo(matchedPath);
    } else {
      this.searchResults = this.validPaths.filter(path =>
        path.toLowerCase().includes(query)
      );
    }
  }

  // Called when clicking a suggestion
  navigateTo(fullPath: string) {
    this.router.navigate([`/${fullPath}`]);
    this.searchResults = [];
    this.searchQuery = '';
  }


  // Close dropdown when clicking outside
  @HostListener('document:click', ['$event'])
  onClickOutside(event: Event) {
    const target = event.target as HTMLElement;
    if (!target.closest('.input-group')) {
      this.searchResults = [];
    }
  }

}
