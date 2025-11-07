import { Injectable } from '@angular/core';
import { comic } from '../models/comic';

@Injectable()
export class ServiceComics {
  getComics(): any {
    let comics = new Array<comic>();
    comics = [
      new comic(
        'Spiderman',
        'https://images-na.ssl-images-amazon.com/images/I/61AYfL5069L.jpg',
        'Hombre araña'
      ),
      new comic(
        'Wolverine',
        'https://i.etsystatic.com/9340224/r/il/42f0e1/1667448004/il_570xN.1667448004_sqy0.jpg',
        'Lobezno'
      ),
      new comic(
        'Guardianes de la Galaxia',
        'https://lanocheamericana.net/wp-content/uploads/2021/11/guardianes-de-la-galaxia-15-90-panini.jpg',
        'Yo soy Groot'
      ),
      new comic(
        'Avengers',
        'https://d26lpennugtm8s.cloudfront.net/stores/057/977/products/ma_avengers_01_01-891178138c020318f315132687055371-640-0.jpg',
        'Los Vengadores'
      ),
      new comic(
        'Spawn',
        'https://i.pinimg.com/originals/e1/d8/ff/e1d8ff4aeab5e567798635008fe98ee1.png',
        'Todd MacFarlane'
      ),
    ];
    return comics;
  }
}
