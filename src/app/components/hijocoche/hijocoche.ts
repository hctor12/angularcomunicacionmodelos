import { Component, Input } from '@angular/core';
import { coche } from '../../models/coche';

@Component({
  selector: 'app-hijocoche',
  standalone: false,
  templateUrl: './hijocoche.html',
  styleUrl: './hijocoche.css',
})
export class Hijocoche {
  @Input() car!: coche;
  public mensaje: string;

  constructor() {
    this.mensaje = '';
  }

  comprobarEstado(): boolean {
    if (this.car.estado == false) {
      this.mensaje = 'El coche está apagado!!!';
      this.car.velocidad = 0;
      return false;
    } else {
      this.mensaje = 'Arrancando!!!';
      return true;
    }
  }

  encenderCoche(): void {
    this.car.estado = !this.car.estado;
    this.comprobarEstado();
  }

  acelerarCoche(): void {
    if (this.comprobarEstado() == false) {
      alert('¿dónde vas? Que estoy apagado!!!');
    } else {
      this.car.velocidad += this.car.aceleracion;
    }
  }
}
