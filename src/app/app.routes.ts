import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'clientes',
    pathMatch: 'full',
  },
  {
    path: 'clientes',
    loadComponent: () =>
      import('./components/clientes-list/clientes-list')
        .then(m => m.ClientesListComponent),
  },
  {
    path: 'clientes/nuevo',
    loadComponent: () =>
      import('./components/clientes-form/clientes-form')
        .then(m => m.ClientesFormComponent),
  },
  {
    path: 'clientes/editar/:id',
    loadComponent: () =>
      import('./components/clientes-form/clientes-form')
        .then(m => m.ClientesFormComponent),
  },
  {
    path: '**',
    redirectTo: 'clientes',
  },
];
