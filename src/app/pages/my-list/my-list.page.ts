import { Component, OnInit } from '@angular/core';
import { FavoriteService } from 'src/app/services/favorite.service';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { RouterModule } from '@angular/router'; 

@Component({
  selector: 'app-my-list',
  templateUrl: './my-list.page.html',
  styleUrls: ['./my-list.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule,  RouterModule ]
})
export class MyListPage implements OnInit {

  movies: any[] = [];

  constructor(
    private favoriteService: FavoriteService,
    private router: Router
  ) {}

  ionViewWillEnter() {
    this.movies = this.favoriteService.getAll();
  }

  ngOnInit() {}

  openDetails(movie: any) {
    this.router.navigate(['/details', movie.id]);
  }
}