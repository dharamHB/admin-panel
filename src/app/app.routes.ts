import { Routes } from '@angular/router';
import { Details } from './pages/details/details';
import { List } from './pages/list/list';
import { Login } from './pages/login/login';

export const appRoutes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: Login },
  { path: 'list', component: List },
  { path: 'detail/:id', component: Details },
];
