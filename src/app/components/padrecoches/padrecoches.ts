import { Component } from '@angular/core';
import { coche } from '../../models/coche';

@Component({
  selector: 'app-padrecoches',
  standalone: false,
  templateUrl: './padrecoches.html',
  styleUrl: './padrecoches.css',
})
export class Padrecoches {
  public cochesArray: Array<coche>;

  constructor() {
    this.cochesArray = [
      { marca: 'Ford', modelo: 'Mustang', velocidad: 400, aceleracion: 30, estado: false },
      { marca: 'Volkswagen', modelo: 'Escarabajo', velocidad: 110, aceleracion: 4, estado: false },
      { marca: 'Lamborghini', modelo: 'Diablo', velocidad: 800, aceleracion: 72, estado: false },
    ];
  }
}
