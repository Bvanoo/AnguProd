import { Component, computed, inject, OnInit, signal } from '@angular/core';
import { Rawg } from '../utils/rawg';
import { Navigation } from '../utils/navigation';

@Component({
  selector: 'app-acceuil',
  templateUrl: './acceuil.html',
  styleUrls: ['./acceuil.css']
})
export class Acceuil implements OnInit {
  _RawG = inject(Rawg);
  _Nav = inject(Navigation);

  jeux = signal<any[]>([]);
  Clip = signal<string | null>(null);
  genres = signal<any[]>([]);

  jeuxTitle = computed(() =>
    this.jeux().map(j => j.name).join(', ')
  );

  ngOnInit() {
    this._Nav.page = 1;
    this.loadGames();
    this.loadGenres();
  }

  loadGames() {
    this._RawG.getGames(this._Nav.page).subscribe(data => {
      const jeuxAvecClips = [...data.results];

      jeuxAvecClips.forEach((jeu, index) => {
        this._RawG.getGameDetails(jeu.id).subscribe(details => {
          if (details.results && details.results.length > 0) {
            const clipUrl = details.results[0]?.data?.max ?? null;
            jeuxAvecClips[index] = {
              ...jeu,
              clipUrl
            };
          } else {
            jeuxAvecClips[index] = {
              ...jeu,
              clipUrl: null
            };
          }
          this.jeux.set([...jeuxAvecClips]);
        });
      });
    });
  }

  loadGenres() {
    this._RawG.getGenres().subscribe(data => {
      this.genres.set(data.results);
    });
  }

  nextPage() {
    this._Nav.page++;
    this.loadGames();
  }

  prevPage() {
    if (this._Nav.page > 1) {
      this._Nav.page--;
      this.loadGames();
    }
  }

  goToGameDetail(gameId: string) {
    this._Nav.goToGameDetail(gameId);
  }
}