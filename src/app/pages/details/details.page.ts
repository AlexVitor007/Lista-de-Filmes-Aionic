import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { MovieService } from '../../services/movie.service';
import { FavoriteService } from '../../services/favorite.service';
import { Location } from '@angular/common';

@Component({
  selector: 'app-details',
  standalone: true,
  imports: [
    IonicModule,
    CommonModule
  ],
  templateUrl: './details.page.html',
  styleUrls: ['./details.page.scss'],
})
export class DetailsPage implements OnInit {

  movie: any;

  constructor(
    private route: ActivatedRoute,
    private movieService: MovieService,
    private favoriteService: FavoriteService,
    private location: Location
  ) {}

  
  goBack() {
    this.location.back();
  }

  ngOnInit() {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.movieService.getMovieDetails(id).subscribe({
      next: data => this.movie = data,
      error: () => {
        // fallback: tenta pegar da lista de favoritos
        const localMovie = this.favoriteService.getAll().find(m => m.id === id);
        if (localMovie) {
          this.movie = localMovie;
        }
      }
    });
  }

  isFavorite() {
    return this.favoriteService.isFavorite(this.movie.id);
  }

  toggleFavorite() {
    this.favoriteService.toggle(this.movie);
  }
}