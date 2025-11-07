import { Component } from '@angular/core';

@Component({
  selector: 'app-padredeportes',
  standalone: false,
  templateUrl: './padredeportes.html',
  styleUrl: './padredeportes.css',
})
export class Padredeportes {
  public deportes: Array<string>;
  public mensaje: string;

  seleccionarFavorito(event: any): void {
    this.mensaje = 'Deporte favorito: ' + event;
    console.log('Comunicando al padre!!!' + event);
  }

  constructor() {
    this.deportes = ['Fútbol', 'Basket', 'Beisbol', 'Natación', 'Dados'];
    this.mensaje = '';
  }
}
