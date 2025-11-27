import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { MusicasComponent } from './musicas/musicas.component';
import { ArtistasComponent } from './artistas/artistas.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'musicas', component: MusicasComponent },
  { path: 'artistas', component: ArtistasComponent }
];
