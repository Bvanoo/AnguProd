import { Component, inject, signal } from '@angular/core';
import { Rawg } from '../utils/rawg';
import { Navigation } from '../utils/navigation';

@Component({
  selector: 'app-best-of-last-year',
  imports: [],
  templateUrl: './best-of-last-year.html',
  styleUrl: './best-of-last-year.css'
})
export class BestOfLastYear {

  _RawG = inject(Rawg);
  _Nav = inject(Navigation);

  jeux = signal<any[]>([]);
  Clip = signal<string | null>(null);
  top = signal(0);
  
  ngOnInit(): void {
    this.loadBestOfLastYear();
  }

  loadBestOfLastYear() {
    const year = new Date().getFullYear();
    const startDate = `${year - 1}-01-01`;
    const endDate = `${year - 1}-12-31`;
    const dateRange = `${startDate},${endDate}`;

    this._RawG.getGames(1, 30, dateRange, '-rating').subscribe(response => {
      this.jeux.set(response.results);
    });
  }

    goToGameDetail(gameId: string) {
    this._Nav.goToGameDetail(gameId);
  }

}
