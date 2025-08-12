// rawg.ts - Service mis à jour
import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class Rawg {
  apiKey = "4d03d34a83644b019594665f03cee8b3"
  baseUrl = 'https://api.rawg.io/api';

  constructor(private http: HttpClient) {}

  getGames(page: number = 1, pageSize = 9, dates?: string, ordering?: string, genres?: string): Observable<any> {
    let url = `${this.baseUrl}/games?key=${this.apiKey}&page=${page}&page_size=${pageSize}`;
    if (dates) {
      url += `&dates=${dates}`;
    }
    if (ordering) {
      url += `&ordering=${ordering}`;
    }
    if (genres) {
    url += `&genres=${genres}`;
    }
    return this.http.get(url);
  }

  getGameById(id: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/games/${id}?key=${this.apiKey}`);
  }

  getGameDetails(id: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/games/${id}/movies?key=${this.apiKey}`);
  }

  getGameScreenshots(id: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/games/${id}/screenshots?key=${this.apiKey}`);
  }

  getGameAchievements(id: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/games/${id}/achievements?key=${this.apiKey}`);
  }

  getGameStores(id: string): Observable<any> {
    return this.http.get(`${this.baseUrl}/games/${id}/stores?key=${this.apiKey}`);
  }

  getGenres(): Observable<any> {
  return this.http.get(`${this.baseUrl}/genres?key=${this.apiKey}`);
  }

  getGamesByQuery(query: string, page: number = 1, pageSize: number = 10): Observable<any> {
  const url = `${this.baseUrl}/games?key=${this.apiKey}&search=${encodeURIComponent(query)}&page=${page}&page_size=${pageSize}`;
  return this.http.get(url);
}
}