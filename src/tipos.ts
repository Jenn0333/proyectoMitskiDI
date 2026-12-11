export interface Album {
  id: number;
  titulo: string;
  anio: number;
  discografica: string;
  tipo: "estudio" | "ep" | "directo";
  producidoPorHyland: boolean;
  cancionMasEscuchada: string;
  cancionFavorita: string;
  descripcion: string;
}

export type NuevoAlbum = Omit<Album, "id">;
