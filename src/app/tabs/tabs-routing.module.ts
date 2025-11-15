import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TabsPage } from './tabs.page';

const routes: Routes = [
  {
    path: '',
    component: TabsPage,
    children: [
      {
        path: 'home',
        loadComponent: () =>
          import('../home/home.page').then((m) => m.HomePage),
      },
      {
        path: 'movies',
        loadComponent: () =>
          import('../pages/movies/movies.page').then((m) => m.MoviesPage),
      },
      {
        path: 'favorites',
        loadComponent: () =>
          import('../pages/favorites/favorites.page').then(
            (m) => m.FavoritesPage
          ),
      },

      {
        path: 'my-list',
        loadComponent: () =>
          import('../pages/my-list/my-list.page').then((m) => m.MyListPage),
      },

      {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full',
      },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class TabsPageRoutingModule {}
