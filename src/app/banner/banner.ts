import { Component, inject, signal } from '@angular/core';
import { Navigation } from '../utils/navigation';
import { FormsModule } from '@angular/forms';
import { Rawg } from '../utils/rawg';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-banner',
  imports: [FormsModule, CommonModule],
  templateUrl: './banner.html',
  styleUrl: './banner.css'
})
export class Banner {
  _router = inject(Navigation);
  _rawg = inject(Rawg);
  
  search = '';
  suggestions = signal<any[]>([]);
  showDropdown = signal<boolean>(false);
  dropdownPosition = { top: 0, left: 0, width: 0 };

  onSearch(event: Event) {
    const input = event.target as HTMLInputElement;
    const query = input.value;
    this.search = query;

    if (!query.trim()) {
      this.suggestions.set([]);
      this.showDropdown.set(false);
      return;
    }

    this._rawg.getGamesByQuery(query, 1, 8).subscribe({
      next: (res) => {
        this.suggestions.set(res.results || []);
        this.showDropdown.set(res.results?.length > 0);
        this.updateDropdownPosition(input);
      },
      error: () => {
        this.suggestions.set([]);
        this.showDropdown.set(false);
      }
    });
  }

  updateDropdownPosition(input: HTMLInputElement) {
    const rect = input.getBoundingClientRect();
    this.dropdownPosition = {
      top: rect.bottom + window.scrollY,
      left: rect.left + window.scrollX,
      width: rect.width
    };
  }

  selectGame(game: any) {
    this.search = game.name;
    this.suggestions.set([]);
    this.showDropdown.set(false);
    this._router.goToGameDetail(game.id.toString());
  }

  onFocus(event: Event) {
    const input = event.target as HTMLInputElement;
    if (this.suggestions().length > 0) {
      this.showDropdown.set(true);
      this.updateDropdownPosition(input);
    }
  }

  onBlur() {
    setTimeout(() => {
      this.showDropdown.set(false);
    }, 200);
  }

  onKeyDown(event: KeyboardEvent) {
    if (event.key === 'Enter') {
      this.goToGameDetail();
    }
    else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
    }
    else if (event.key === 'Escape') {
      this.showDropdown.set(false);
    }
  }

  goToGameDetail() {
    if (!this.search.trim()) {
      return;
    }

    if (this.suggestions().length > 0) {
      const exactMatch = this.suggestions().find(game => 
        game.name.toLowerCase() === this.search.toLowerCase()
      );
      
      if (exactMatch) {
        this.selectGame(exactMatch);
        return;
      }

      this.selectGame(this.suggestions()[0]);
      return;
    }

    this._rawg.getGamesByQuery(this.search, 1, 1).subscribe({
      next: (res) => {
        if (res.results?.length > 0) {
          this.selectGame(res.results[0]);
        } else {
          console.warn('Aucun jeu trouvé pour:', this.search);
        }
      },
      error: (error) => {
        console.error('Erreur lors de la recherche:', error);
      }
    });
  }
}