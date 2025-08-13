import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Rawg } from '../utils/rawg';
import { Navigation } from '../utils/navigation';

@Component({
  selector: 'app-genres',
  templateUrl: './genres.html',
  styleUrls: ['./genres.css']
})
export class Genres implements OnInit {

  _RawG = inject(Rawg);
  _Nav = inject(Navigation);
  _route = inject(ActivatedRoute);

  genres = signal<any[]>([]);
  jeux = signal<any[]>([]);
  currentGenre = signal<string | null>(null);

  ngOnInit() {
    this.loadGenres();

    this._route.paramMap.subscribe(params => {
      const genreSlug = params.get('genre');
      if (genreSlug) {
        const genreName = genreSlug.replace(/-/g, ' ');
        this.currentGenre.set(genreSlug);
        this.loadGamesByGenre(genreSlug);
      }
    });
  }

  loadGenres() {
    this._RawG.getGenres().subscribe(response => {
      this.genres.set(response.results);
    });
  }

  loadGamesByGenre(genre: string) {
    this._RawG.getGames(this._Nav.page, 9, undefined, '-rating', genre)
      .subscribe(response => {
        this.jeux.set(response.results);
      });
  }

  nextPage() {
    this._Nav.page++;
    this.loadGamesByGenre(this.currentGenre()!);
  }

  prevPage() {
    if (this._Nav.page > 1) {
      this._Nav.page--;
      this.loadGamesByGenre(this.currentGenre()!);
    }
  }
      goToGameDetail(gameId: string) {
    this._Nav.goToGameDetail(gameId);
  }
}
