import { Component } from '@angular/core';

@Component({
  selector: 'app-menu',
  standalone: false,
  templateUrl: './menu.html',
  styleUrls: ['./menu.css'],
})
export class Menu {
  public rutas: Array<{ path: string; name: string }>;

  constructor() {
    this.rutas = [
      { path: '', name: 'ListaProductos' },
      { path: 'padrecoches', name: 'PadreCoches' },
      { path: 'padredeportes', name: 'PadreDeportes' },
      { path: 'libreria', name: 'Librería' },
    ];
  }
}
