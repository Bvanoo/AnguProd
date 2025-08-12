import { Component, inject, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Rawg } from '../utils/rawg';
import { CommonModule } from '@angular/common';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

@Component({
  selector: 'app-game-detail',
  imports: [CommonModule],
  templateUrl: './game-detail.html',
  styleUrl: './game-detail.css'
})
export class GameDetail implements OnInit {
  private route = inject(ActivatedRoute);
  private rawg = inject(Rawg);
  private sanitizer = inject(DomSanitizer);

  game = signal<any>(null);
  screenshots = signal<any[]>([]);
  trailers = signal<any[]>([]);
  achievements = signal<any[]>([]);
  stores = signal<any[]>([]);
  loading = signal<boolean>(true);
  activeImageIndex = signal<number>(0);

  ngOnInit() {
    this.route.params.subscribe(params => {
      const gameId = params['game'];
      if (gameId) {
        this.loadGameDetails(gameId);
      }
    });
  }

  loadGameDetails(gameId: string) {
    this.loading.set(true);

    this.rawg.getGameById(gameId).subscribe({
      next: (gameData) => {
        this.game.set(gameData);
        this.loading.set(false);
      },
      error: (error) => {
        console.error('Erreur lors du chargement du jeu:', error);
        this.loading.set(false);
      }
    });
    this.rawg.getGameScreenshots(gameId).subscribe({
      next: (data) => this.screenshots.set(data.results || []),
      error: () => this.screenshots.set([])
    });

    this.rawg.getGameDetails(gameId).subscribe({
      next: (data) => this.trailers.set(data.results || []),
      error: () => this.trailers.set([])
    });

    this.rawg.getGameAchievements(gameId).subscribe({
      next: (data) => this.achievements.set(data.results?.slice(0, 6) || []),
      error: () => this.achievements.set([])
    });

    this.rawg.getGameStores(gameId).subscribe({
      next: (data) => {
        this.stores.set(data.results || []);
      },
      error: (error) => {
        console.error('Erreur lors du chargement des stores:', error);
        this.stores.set([]);
      }
    });
  }

  getFormattedDate(dateString: string): string {
    if (!dateString) return 'Date inconnue';
    return new Date(dateString).toLocaleDateString('fr-FR');
  }

  getSanitizedDescription(): SafeHtml {
    const game = this.game();
    if (!game?.description) return '';
    return this.sanitizer.bypassSecurityTrustHtml(game.description);
  }

  changeActiveImage(index: number) {
    this.activeImageIndex.set(index);
  }

  getMetacriticColor(score: number): string {
    if (score >= 75) return '#6c3';
    if (score >= 50) return '#fc3';
    return '#f00';
  }

  getRatingColor(rating: number): string {
    if (rating >= 4) return '#6c3';
    if (rating >= 3) return '#fc3';
    return '#f00';
  }

  getStoreName(store: any): string {
    if (store.store?.name) {
      return store.store.name;
    }
    if (store.name) {
      return store.name;
    }
    if (store.store?.domain) {
      return store.store.domain;
    }
    return 'Store inconnu';
  }

  getStoreUrl(store: any): string {
    if (store.url && store.url !== '') {
      return store.url;
    }


    if (store.store?.domain) {
      switch (store.store.slug) {
        case 'steam':
          return store.store.domain.startsWith('http') ? store.store.domain : `https://${store.store.domain}`;
        case 'epic-games':
          return 'https://www.epicgames.com/store';
        case 'gog':
          return 'https://www.gog.com';
        default:
          return store.store.domain.startsWith('http') ? store.store.domain : `https://${store.store.domain}`;
      }
    }

    return '#';
  }

  getGameStores(): any[] {
    const game = this.game();
    const apiStores = this.stores();

    if (game?.stores && apiStores.length > 0) {
      return game.stores.map((gameStore: any) => {
        const apiStore = apiStores.find((api: any) => api.store_id === gameStore.store?.id);
        return {
          ...gameStore,
          url: (apiStore?.url && apiStore.url !== '') ? apiStore.url : gameStore.url
        };
      });
    }

    if (game?.stores) {
      return game.stores;
    }

    if (apiStores.length > 0) {
      return apiStores;
    }

    return [];
  }
}