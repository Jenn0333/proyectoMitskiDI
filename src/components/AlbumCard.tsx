import type { Album } from "../tipos.ts";
import { Boton } from "./Boton.tsx";

interface AlbumCardProps {
  album: Album;
  esFavorito: boolean;
  onEditar: (album: Album) => void;
  onBorrar: (id: number) => void;
  onFavorito: (id: number) => void;
}

export function AlbumCard({
  album,
  esFavorito,
  onEditar,
  onBorrar,
  onFavorito,
}: AlbumCardProps) {
  return (
    <article>
      <h3>
        {esFavorito && "⭐ "}
        {album.titulo} ({album.anio})
      </h3>
      <p>
        {album.tipo} - {album.discografica} - Producido por Hyland:{" "}
        {album.producidoPorHyland ? "Sí" : "No"}
      </p>
      <p>Más escuchada: {album.cancionMasEscuchada}</p>
      <p>Mi favorita: {album.cancionFavorita}</p>
      <p>{album.descripcion}</p>
      <Boton onClick={() => onFavorito(album.id)}>
        {esFavorito ? "Quitar favorito" : "Favorito"}
      </Boton>{" "}
      <Boton onClick={() => onEditar(album)}>Editar</Boton>{" "}
      <Boton onClick={() => onBorrar(album.id)}>Borrar</Boton>
    </article>
  );
}
