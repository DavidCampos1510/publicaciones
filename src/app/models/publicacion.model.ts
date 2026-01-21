export interface Publicacion {
  id: number;
  titulo: string;
  subtitulo?: string;
  descripcion: string;
  imagen?: string | null;
  fecha: string;
}

