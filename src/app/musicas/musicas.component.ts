import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MusicaService, Musica } from '../musica.service';

@Component({
  selector: 'app-musicas',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './musicas.component.html',
  styleUrls: ['./musicas.component.css']
})
export class MusicasComponent implements OnInit {
  private api = inject(MusicaService);

  musicas: Musica[] = [];
  carregando = false;
  salvando = false;
  erro = '';

  titulo = '';
  artista = '';
  ano: number | null = null;
  genero = '';
  duracao_seg: number | null = null;

  ngOnInit() {
    this.carregar();
  }

  carregar() {
    this.carregando = true;
    this.api.listar().subscribe({
      next: (musicas) => {
        this.musicas = musicas;
        this.carregando = false;
      },
      error: (err) => {
        this.erro = err.error?.error ?? 'Falha ao carregar músicas';
        this.carregando = false;
      }
    });
  }

  criar() {
    if (!this.titulo.trim() || !this.artista.trim() || this.ano == null || !this.genero.trim() || this.duracao_seg == null) {
      this.erro = 'Preencha todos os campos obrigatórios';
      return;
    }

    const musica: Musica = {
      titulo: this.titulo.trim(),
      artista: this.artista.trim(),
      ano: Number(this.ano),
      genero: this.genero.trim(),
      duracao_seg: Number(this.duracao_seg)
    };

    console.log('📤 Enviando música:', musica);

    this.salvando = true;
    this.api.criar(musica).subscribe({
      next: (nova) => {
        console.log('✅ Criado:', nova);
        this.titulo = '';
        this.artista = '';
        this.ano = null;
        this.genero = '';
        this.duracao_seg = null;
        this.salvando = false;
        this.erro = '';
        this.carregar();
      },
      error: (err) => {
        this.erro = err.error?.error ?? 'Falha ao criar música';
        this.salvando = false;
      }
    });
  }

  excluir(id?: string) {
    if (!id) return;
    if (!confirm('Tem certeza que deseja excluir esta música?')) return;

    this.api.excluir(id).subscribe({
      next: () => this.carregar(),
      error: (err) => {
        this.erro = err.error?.error ?? 'Falha ao excluir música';
      }
    });
  }
}
