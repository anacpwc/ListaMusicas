import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Musica {
  _id?: string;
  titulo: string;
  artista: string;  
  ano: number;
  genero: string;
  duracao_seg: number;
}

@Injectable({
  providedIn: 'root'
})
export class MusicaService {
  private http = inject(HttpClient);
  private base = 'http://localhost:3000/musicas';

  listar(): Observable<Musica[]> {
    return this.http.get<Musica[]>(this.base);
  }

  buscarPorId(id: string): Observable<Musica> {
    return this.http.get<Musica>(`${this.base}/${id}`);
  }

  criar(musica: Musica): Observable<Musica> {
    return this.http.post<Musica>(this.base, musica);
  }

  atualizar(id: string, musica: Partial<Musica>): Observable<Musica> {
    return this.http.patch<Musica>(`${this.base}/${id}`, musica);
  }

  excluir(id: string): Observable<void> {
    return this.http.delete<void>(`${this.base}/${id}`);
  }
}
