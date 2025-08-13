import { Component, inject, signal } from '@angular/core';
import { Navigation } from '../utils/navigation';
import { Rawg } from '../utils/rawg';

@Component({
  selector: 'app-last-week',
  imports: [],
  templateUrl: './last-week.html',
  styleUrl: './last-week.css'
})
export class LastWeek {

  
  _RawG = inject(Rawg);
  jeux = signal<any[]>([]);
  Clip = signal<string | null>(null);
  _Nav = inject(Navigation);

  ngOnInit(): void {
    this.loadWeek();
  }

loadWeek() {
  const today = new Date();
  const priorDate = new Date();
  priorDate.setDate(today.getDate() - 7);

  const startDate = priorDate.toISOString().split('T')[0];
  const endDate = today.toISOString().split('T')[0];

  const dateRange = `${startDate},${endDate}`;

  this._RawG.getGames(this._Nav.page, 9, dateRange).subscribe(response => {
    this.jeux.set(response.results);
  });
}

  nextPage() {
    this._Nav.page++;
    this.loadWeek();
  }
  
  prevPage(){
    if (this._Nav.page > 1) {
      this._Nav.page--;
      this.loadWeek();
    }
  }

      goToGameDetail(gameId: string) {
    this._Nav.goToGameDetail(gameId);
  }
}
