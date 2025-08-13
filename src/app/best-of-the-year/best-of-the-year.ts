import { Component, inject, signal } from '@angular/core';
import { Rawg } from '../utils/rawg';
import { Navigation } from '../utils/navigation';

@Component({
  selector: 'app-best-of-the-year',
  imports: [],
  templateUrl: './best-of-the-year.html',
  styleUrl: './best-of-the-year.css'
})
export class BestOfTheYear {

  _RawG = inject(Rawg);
  jeux = signal<any[]>([]);
  Clip = signal<string | null>(null);
  _Nav = inject(Navigation);
  top = signal(0);
  ngOnInit(): void {
    this.loadBestOfYear();
  }

loadBestOfYear() {
  const year = new Date().getFullYear();
  const startDate = `${year}-01-01`;
  const endDate = `${year}-12-31`;
  const dateRange = `${startDate},${endDate}`;

  this._RawG.getGames(1, 21, dateRange, '-rating').subscribe(response => {
    this.jeux.set(response.results);
  });
}
  goToGameDetail(gameId: string) {
  this._Nav.goToGameDetail(gameId);
}
}
