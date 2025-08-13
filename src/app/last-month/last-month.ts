import { Component, inject, OnInit, signal } from '@angular/core';
import { Rawg } from '../utils/rawg';
import { Navigation } from '../utils/navigation';

@Component({
  selector: 'app-last-month',
  imports: [],
  templateUrl: './last-month.html',
  styleUrl: './last-month.css'
})
export class LastMonth implements OnInit{

  _RawG = inject(Rawg);
  jeux = signal<any[]>([]);
  Clip = signal<string | null>(null);
  _Nav = inject(Navigation);

  ngOnInit(): void {
    this.loadMonth();
  }

loadMonth() {
  const today = new Date();
  const priorDate = new Date();
  priorDate.setDate(today.getDate() - 30);

  const startDate = priorDate.toISOString().split('T')[0];  // format YYYY-MM-DD
  const endDate = today.toISOString().split('T')[0];

  const dateRange = `${startDate},${endDate}`;

  this._RawG.getGames(this._Nav.page, 9, dateRange).subscribe(response => {
    this.jeux.set(response.results);  // ou adapte selon la structure de ta réponse
  });
}

  nextPage() {
    this._Nav.page++;
    this.loadMonth();
  }
  
  prevPage(){
    if (this._Nav.page > 1) {
      this._Nav.page--;
      this.loadMonth();
    }
  }
      goToGameDetail(gameId: string) {
    this._Nav.goToGameDetail(gameId);
  }
}
