import { Routes } from '@angular/router';

export const ROUTES: Routes = [
  {
    path: '',
    title: 'Neorgana® Paediatric NeuroRegeneration Program',
    loadComponent: () => import('./home/home.page').then((m) => m.HomePage),
  },
  {
    path: 'brand',
    title: 'Brand design manual · Neorgana®',
    loadComponent: () => import('./brand/brand.page').then((m) => m.BrandPage),
  },
  { path: '**', redirectTo: '' },
];
