import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Banner } from './banner/banner';
import { Footer } from './footer/footer';
import { Aside } from './aside/aside';
import { Rawg } from './utils/rawg';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, Banner, Footer, Aside],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit{
  protected readonly title = signal('prodSteamAngu');

  genres: any[] = [];
  selectedGenre: string | null = null;
  _RawG = inject(Rawg)
  ngOnInit(): void {
    this._RawG.getGenres().subscribe(res => {
      this.genres = res.results;
      if (this.genres.length > 0) {
        this.selectedGenre = this.genres[0].slug;
      }
    });
  }
    onGenreChange(newGenreSlug: string) {
    this.selectedGenre = newGenreSlug;
  }

}
