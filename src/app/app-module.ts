import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { App } from './app';
import { Listaproductos } from './components/listaproductos/listaproductos';
import { appRoutingProvider, routing } from './app-routing';
import { Menu } from './components/menu/menu';
import { Hijocoche } from './components/hijocoche/hijocoche';
import { Padrecoches } from './components/padrecoches/padrecoches';
import { Padredeportes } from './components/padredeportes/padredeportes';
import { Hijodeporte } from './components/hijodeporte/hijodeporte';
import { LibreriaComponent } from './components/libreria-component/libreria-component';
import { ComicComponent } from './components/comic-component/comic-component';
import { FormsModule } from '@angular/forms';
import { ServiceComics } from './services/service-comic';

@NgModule({
  declarations: [
    App,
    Listaproductos,
    Menu,
    Hijocoche,
    Padrecoches,
    Padredeportes,
    Hijodeporte,
    LibreriaComponent,
    ComicComponent,
  ],
  imports: [BrowserModule, routing, FormsModule],
  providers: [provideBrowserGlobalErrorListeners(), appRoutingProvider, ServiceComics],
  bootstrap: [App],
})
export class AppModule {}
