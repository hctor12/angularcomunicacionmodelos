import { RouterModule, Routes } from '@angular/router';
import { Listaproductos } from './components/listaproductos/listaproductos';
import { ModuleWithProviders } from '@angular/core';
import { Padrecoches } from './components/padrecoches/padrecoches';
import { Padredeportes } from './components/padredeportes/padredeportes';
import { Hijodeporte } from './components/hijodeporte/hijodeporte';
import { LibreriaComponent } from './components/libreria-component/libreria-component';

const routes: Routes = [
  { path: '', component: Listaproductos },
  { path: 'padrecoches', component: Padrecoches },
  { path: 'padredeportes', component: Padredeportes },
  { path: 'libreria', component: LibreriaComponent },
];

export const appRoutingProvider: any[] = [];
export const routing: ModuleWithProviders<any> = RouterModule.forRoot(routes);
