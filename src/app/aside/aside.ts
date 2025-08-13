import { Component, inject, OnInit, signal } from '@angular/core';
import { Rawg } from '../utils/rawg';
import { Navigation } from '../utils/navigation';
import { CommonModule } from '@angular/common';
import { GenreFilter } from '../utils/genre-filter';

@Component({
  selector: 'app-aside',
  imports: [CommonModule],
  templateUrl: './aside.html',
  styleUrl: './aside.css'
})

export class Aside implements OnInit {

  _RawG = inject(Rawg);
  _router = inject(Navigation)
  _Genre = inject(GenreFilter)

  genres = signal<any[]>([]);

  ngOnInit() {
    this._RawG.getGenres().subscribe(data => {
      this.genres.set(data.results);
    });
  }
  Trad: { [key: string]: string } = {
    "action": "Action",
    "indie": "Indépendant",
    "adventure": "Aventure",
    "rpg": "Jeu de rôle",
    "strategy": "Stratégie",
    "shooter": "Tir",
    "casual": "Occasionnel",
    "simulation": "Simulation",
    "puzzle": "Casse-tête",
    "arcade": "Arcade",
    "platformer": "Plateforme",
    "racing": "Course",
    "massively-multiplayer": "MMO",
    "sports": "Sport",
    "fighting": "Combat",
    "family": "Famille",
    "board-games": "Jeux de société",
    "educational": "Éducatif",
    "card": "Jeu de cartes"
  };

  isOpenRelease = false;
  isOpenStyle = false;
  isOpenBest = false;

  openMenuRelease(): void {
    this.isOpenRelease = !this.isOpenRelease;
    if (this.isOpenStyle) {
      this.isOpenStyle = !this.isOpenStyle
    }else if(this.isOpenBest){
      this.isOpenBest = !this.isOpenBest
    }
  }
  openMenuStyle(): void {
    this.isOpenStyle = !this.isOpenStyle;
    if (this.isOpenBest) {
      this.isOpenBest = !this.isOpenBest
    }else if(this.isOpenRelease){
      this.isOpenRelease = !this.isOpenRelease
    }
  }
  openMenuBest(): void {
    this.isOpenBest = !this.isOpenBest;
    if (this.isOpenStyle) {
      this.isOpenStyle = !this.isOpenStyle
    }else if(this.isOpenRelease){
      this.isOpenRelease = !this.isOpenRelease
    }
  }

  selectGenre(genreName: string) {
    const genre = genreName.toLowerCase().replace(/\s+/g, '-');
    this._router.goToGenre(genre);
  }

}
