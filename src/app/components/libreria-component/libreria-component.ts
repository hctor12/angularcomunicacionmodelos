import { Component, ViewChild, ElementRef, OnInit } from '@angular/core';
import { comic } from '../../models/comic';
import { ServiceComics } from '../../services/service-comic';
@Component({
  selector: 'app-libreria',
  standalone: false,
  templateUrl: './libreria-component.html',
  styleUrl: './libreria-component.css',
})
export class LibreriaComponent implements OnInit {
  @ViewChild('cajatitulo') cajaTitulo!: ElementRef;
  @ViewChild('cajadescripcion') cajaDescripcion!: ElementRef;
  @ViewChild('cajaimagen') cajaImagen!: ElementRef;
  public comics!: Array<comic>;
  public comicFavorito!: comic;

  createComic(): void {
    let titulo = this.cajaTitulo.nativeElement.value;
    let descripcion = this.cajaDescripcion.nativeElement.value;
    let imagen = this.cajaImagen.nativeElement.value;
    let comicNew = new comic(titulo, imagen, descripcion);
    this.comics.push(comicNew);
  }

  seleccionarFavorito(favorito: comic): void {
    this.comicFavorito = favorito;
  }

  deleteComic(index: number) {
    this.comics.splice(index, 1);
  }

  constructor(private _service: ServiceComics) {}

  ngOnInit(): void {
    this.comics = this._service.getComics();
  }
}
