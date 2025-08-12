import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class GenreFilter {
    selectedGenre = signal<string | null>(null);

  setGenre(genre: string) {
    this.selectedGenre.set(genre);
  }
}
