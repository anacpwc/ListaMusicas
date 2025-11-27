import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Artista {
  _id?: string;
  nome: string;
  pais: string;
  genero: string;
  ano_estreia: number;
}

@Injectable({
  providedIn: 'root'
})
export class ArtistaService {
  private http = inject(HttpClient);
  private base = 'http://localhost:3000/artistas';

  listar(): Observable<Artista[]> {
    return this.http.get<Artista[]>(this.base);
  }

  buscarPorId(id: string): Observable<Artista> {
    return this.http.get<Artista>(`${this.base}/${id}`);
  }

  criar(artista: Artista): Observable<Artista> {
    return this.http.post<Artista>(this.base, artista);
  }

  atualizar(id: string, artista: Partial<Artista>): Observable<Artista> {
    return this.http.patch<Artista>(`${this.base}/${id}`, artista);
  }

  excluir(id: string): Observable<void> {
    return this.http.delete<void>(`${this.base}/${id}`);
  }
}
