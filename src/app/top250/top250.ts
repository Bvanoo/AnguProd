import { Component, inject, signal } from '@angular/core';
import { Rawg } from '../utils/rawg';
import { Navigation } from '../utils/navigation';

@Component({
  selector: 'app-top250',
  imports: [],
  templateUrl: './top250.html',
  styleUrl: './top250.css'
})
export class Top250 {

 _RawG = inject(Rawg);
  jeux = signal<any[]>([]);
  Clip = signal<string | null>(null);
  _Nav = inject(Navigation);
  top = signal(0);
  ngOnInit(): void {
    this.loadTop250();
  }

loadTop250() {
 
  this._RawG.getGames(this._Nav.page, 9, undefined,'-rating').subscribe(response => {
    this.jeux.set(response.results);
  });
}

  nextPage() {
    if (this._Nav.page < 32) {
    this._Nav.page++;
    this.loadTop250();
  }
}
  
  prevPage(){
    if (this._Nav.page > 1) {
      this._Nav.page--;
      this.loadTop250();
    }
  }

      goToGameDetail(gameId: string) {
    this._Nav.goToGameDetail(gameId);
  }
}
