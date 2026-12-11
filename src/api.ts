import type { Album, NuevoAlbum } from "./tipos.ts";

const URL_ALBUMES = "http://localhost:3000/albumes";
const CABECERAS = { "Content-Type": "application/json" };

export const api = {
  async listar(signal?: AbortSignal): Promise<Album[]> {
    const res = await fetch(URL_ALBUMES, { signal });
    if (!res.ok) throw new Error(`Error ${res.status}`);
    return res.json();
  },

  async crear(datos: NuevoAlbum): Promise<Album> {
    const res = await fetch(URL_ALBUMES, {
      method: "POST",
      headers: CABECERAS,
      body: JSON.stringify(datos),
    });
    if (!res.ok) throw new Error(`Error ${res.status}`);
    return res.json();
  },

  async actualizar(id: number, datos: NuevoAlbum): Promise<Album> {
    const res = await fetch(`${URL_ALBUMES}/${id}`, {
      method: "PUT",
      headers: CABECERAS,
      body: JSON.stringify(datos),
    });
    if (!res.ok) throw new Error(`Error ${res.status}`);
    return res.json();
  },

  async eliminar(id: number): Promise<void> {
    const res = await fetch(`${URL_ALBUMES}/${id}`, { method: "DELETE" });
    if (!res.ok) throw new Error(`Error ${res.status}`);
  },
};
