import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ArtistaService, Artista } from '../artista.service';

@Component({
  selector: 'app-artistas',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './artistas.component.html',
  styleUrls: ['./artistas.component.css']
})
export class ArtistasComponent implements OnInit {
  private api = inject(ArtistaService);

  artistas: Artista[] = [];
  carregando = false;
  salvando = false;
  erro = '';

  nome = '';
  pais = '';
  genero = '';
  ano_estreia: number | null = null;

  ngOnInit() {
    this.carregar();
  }

  carregar() {
    this.carregando = true;
    this.api.listar().subscribe({
      next: (artistas) => {
        this.artistas = artistas;
        this.carregando = false;
      },
      error: () => {
        this.erro = 'Falha ao carregar artistas';
        this.carregando = false;
      }
    });
  }

  criar() {
    if (!this.nome.trim() || !this.pais.trim() || !this.genero.trim() || this.ano_estreia == null) {
      this.erro = 'Preencha todos os campos obrigatórios';
      return;
    }

    const artista: Artista = {
      nome: this.nome.trim(),
      pais: this.pais.trim(),
      genero: this.genero.trim(),
      ano_estreia: Number(this.ano_estreia)
    };

    this.salvando = true;
    this.api.criar(artista).subscribe({
      next: () => {
        this.nome = '';
        this.pais = '';
        this.genero = '';
        this.ano_estreia = null;
        this.salvando = false;
        this.erro = '';
        this.carregar();
      },
      error: () => {
        this.erro = 'Falha ao criar artista';
        this.salvando = false;
      }
    });
  }

  excluir(id?: string) {
    if (!id) return;
    if (!confirm('Deseja excluir este artista?')) return;

    this.api.excluir(id).subscribe({
      next: () => this.carregar(),
      error: () => {
        this.erro = 'Falha ao excluir artista';
      }
    });
  }
}
