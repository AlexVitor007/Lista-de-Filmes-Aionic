import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class FavoriteService {

  private storageKey = 'favoriteMovies';
  private favorites: any[] = [];

  constructor() {
    this.loadFavorites();
  }

  loadFavorites() {
    const stored = localStorage.getItem(this.storageKey);
    this.favorites = stored ? JSON.parse(stored) : [];
  }

  private saveFavorites() {
    localStorage.setItem(this.storageKey, JSON.stringify(this.favorites));
  }

  getAll() {
    return this.favorites;
  }

  isFavorite(id: number): boolean {
    return this.favorites.some(m => m.id === id);
  }

  toggle(movie: any) {
    if (this.isFavorite(movie.id)) {
      this.favorites = this.favorites.filter(m => m.id !== movie.id);
    } else {
      this.favorites.push(movie);
    }
    this.saveFavorites();
  }
}