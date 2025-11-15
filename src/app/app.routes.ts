import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'tabs',
    pathMatch: 'full'
  },
  {
    path: 'tabs',
    loadChildren: () =>
      import('./tabs/tabs-routing.module').then(m => m.TabsPageRoutingModule)
  },

  // Página de detalhes
  {
    path: 'details/:id',
    loadComponent: () =>
      import('./pages/details/details.page').then(m => m.DetailsPage)
  },


  {
    path: 'movies',
    loadComponent: () =>
      import('./pages/movies/movies.page').then(m => m.MoviesPage)
  },
  {
    path: 'favorites',
    loadComponent: () =>
      import('./pages/favorites/favorites.page').then(m => m.FavoritesPage)
  },
  {
    path: 'my-list',
    loadComponent: () =>
      import('./pages/my-list/my-list.page').then(m => m.MyListPage)
  }
];