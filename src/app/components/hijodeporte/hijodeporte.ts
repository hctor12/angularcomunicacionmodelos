import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-hijodeporte',
  standalone: false,
  templateUrl: './hijodeporte.html',
  styleUrl: './hijodeporte.css',
})
export class Hijodeporte {
  @Input() sport!: string;
  @Output() seleccionarFavoritoPadre: EventEmitter<any> = new EventEmitter();

  seleccionarFavoritoHijo(): void {
    this.seleccionarFavoritoPadre.emit(this.sport);
  }
}
