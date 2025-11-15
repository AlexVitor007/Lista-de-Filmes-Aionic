import { Component, OnInit } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';

import {
  IonHeader, IonToolbar, IonTitle, IonContent,
  IonSearchbar, IonList, IonItem, IonThumbnail, IonLabel,
  IonButton, IonIcon
} from '@ionic/angular/standalone';

import { Router } from '@angular/router';
import { MovieService } from '../../services/movie.service';
import { FavoriteService } from '../../services/favorite.service';

@Component({
  selector: 'app-movies',
  standalone: true,
  templateUrl: './movies.page.html',
  styleUrls: ['./movies.page.scss'],
  imports: [
    CommonModule,
    FormsModule,
    DatePipe,

    IonHeader,
    IonToolbar,
    IonTitle,
    IonContent,
    IonSearchbar,
    IonList,
    IonItem,
    IonThumbnail,
    IonLabel,
  ],
})
export class MoviesPage implements OnInit {

  movies: any[] = [];
  searchQuery: string = '';

  constructor(
    private movieService: MovieService,
    private favoriteService: FavoriteService,
    private router: Router    // ← necessário para navegação
  ) {}

  ngOnInit() {
    this.loadPopularMovies();
  }

  loadPopularMovies() {
    this.movieService.getPopularMovies().subscribe((res: any) => {
      this.movies = res.results;
    });
  }

  searchMovies() {
    if (this.searchQuery.trim() === '') {
      this.loadPopularMovies();
      return;
    }

    this.movieService.searchMovies(this.searchQuery).subscribe((res: any) => {
      this.movies = res.results;
    });
  }



  isFavorite(id: number) {
    return this.favoriteService.isFavorite(id);
  }

  openDetails(id: number) {
    this.router.navigate(['/details', id]);
  }
}