import { Component, inject, signal } from '@angular/core';
import { Rawg } from '../utils/rawg';
import { Navigation } from '../utils/navigation';

@Component({
  selector: 'app-next-week',
  imports: [],
  templateUrl: './next-week.html',
  styleUrl: './next-week.css'
})
export class NextWeek {

 
  _RawG = inject(Rawg);
  jeux = signal<any[]>([]);
  Clip = signal<string | null>(null);
  _Nav = inject(Navigation);

  ngOnInit(): void {
    this.loadNextWeek();
  }

loadNextWeek() {
  const today = new Date();
  const nextWeek = new Date();
  nextWeek.setDate(today.getDate() + 7);

  const startDate = today.toISOString().split('T')[0];
  const endDate = nextWeek.toISOString().split('T')[0];

  const dateRange = `${startDate},${endDate}`;

  this._RawG.getGames(this._Nav.page, 9, dateRange).subscribe(response => {
    this.jeux.set(response.results);
  });
}

  nextPage() {
    this._Nav.page++;
    this.loadNextWeek();
  }
  
  prevPage(){
    if (this._Nav.page > 1) {
      this._Nav.page--;
      this.loadNextWeek();
    }
  }

    goToGameDetail(gameId: string) {
    this._Nav.goToGameDetail(gameId);
  }
}
