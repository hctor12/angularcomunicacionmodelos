import { Component, Input, Output, EventEmitter } from '@angular/core';
import { comic } from '../../models/comic';

@Component({
  selector: 'app-comic',
  standalone: false,
  templateUrl: './comic-component.html',
  styleUrl: './comic-component.css',
})
export class ComicComponent {
  @Input() comic!: comic;
  @Input() index!: number;
  @Output() seleccionarFavorito: EventEmitter<any> = new EventEmitter<any>();
  @Output() deleteComic: EventEmitter<any> = new EventEmitter<any>();

  eliminarComic(): void {
    this.deleteComic.emit(this.index);
  }

  marcarFavorito(): void {
    this.seleccionarFavorito.emit(this.comic);
  }
}
