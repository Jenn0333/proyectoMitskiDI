import { useState } from "react";
import type { ChangeEvent, SubmitEvent } from "react";
import type { Album, NuevoAlbum } from "../tipos.ts";
import { Boton } from "./Boton.tsx";

const DISCOGRAFICAS = [
  "Autoeditado",
  "Double Double Whammy",
  "Dead Oceans",
  "Otra",
];
const TIPOS = ["estudio", "ep", "directo"];

interface AlbumFormProps {
  inicial: Album | null;
  onGuardar: (datos: NuevoAlbum) => void;
  onCancelar: () => void;
}

export function AlbumForm({ inicial, onGuardar, onCancelar }: AlbumFormProps) {
  const [valores, setValores] = useState({
    titulo: inicial?.titulo ?? "",
    anio: inicial ? String(inicial.anio) : "",
    discografica: inicial?.discografica ?? "",
    tipo: inicial?.tipo ?? "estudio",
    producidoPorHyland: inicial?.producidoPorHyland ?? false,
    cancionMasEscuchada: inicial?.cancionMasEscuchada ?? "",
    cancionFavorita: inicial?.cancionFavorita ?? "",
    descripcion: inicial?.descripcion ?? "",
  });
  const [error, setError] = useState("");

  function handleChange(
    e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>,
  ) {
    const { name, value } = e.target;
    setValores({ ...valores, [name]: value });
  }

  function handleCheckbox(e: ChangeEvent<HTMLInputElement>) {
    setValores({ ...valores, producidoPorHyland: e.target.checked });
  }

  function validar(): string {
    if (valores.titulo.trim() === "") return "El título es obligatorio";
    const anio = Number(valores.anio);
    if (valores.anio === "" || anio < 2000 || anio > 2030)
      return "El año debe estar entre 2000 y 2030";
    if (valores.discografica === "") return "Elige una discográfica";
    if (valores.cancionMasEscuchada.trim() === "")
      return "Escribe la canción más escuchada";
    if (valores.cancionFavorita.trim() === "")
      return "Escribe tu canción favorita";
    if (valores.descripcion.trim() === "") return "Escribe una descripción";
    return "";
  }

  function enviar(e: SubmitEvent<HTMLFormElement>) {
    e.preventDefault();
    const mensaje = validar();
    setError(mensaje);
    if (mensaje !== "") return;

    onGuardar({
      ...valores,
      anio: Number(valores.anio),
      tipo: valores.tipo as Album["tipo"],
    });
  }

  return (
    <form onSubmit={enviar} noValidate>
      {error && <p role="alert">⚠️ {error}</p>}
      <p>
        <label>
          Título:{" "}
          <input name="titulo" value={valores.titulo} onChange={handleChange} />
        </label>
      </p>
      <p>
        <label>
          Año:{" "}
          <input
            name="anio"
            type="number"
            value={valores.anio}
            onChange={handleChange}
          />
        </label>
      </p>
      <p>
        <label>
          Discográfica:{" "}
          <select
            name="discografica"
            value={valores.discografica}
            onChange={handleChange}
          >
            <option value="">Elige una…</option>
            {DISCOGRAFICAS.map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </label>
      </p>
      <p>
        Tipo:{" "}
        {TIPOS.map((t) => (
          <label key={t}>
            <input
              type="radio"
              name="tipo"
              value={t}
              checked={valores.tipo === t}
              onChange={handleChange}
            />
            {t}{" "}
          </label>
        ))}
      </p>
      <p>
        <label>
          <input
            type="checkbox"
            checked={valores.producidoPorHyland}
            onChange={handleCheckbox}
          />
          Producido por Patrick Hyland
        </label>
      </p>
      <p>
        <label>
          Canción más escuchada:{" "}
          <input
            name="cancionMasEscuchada"
            value={valores.cancionMasEscuchada}
            onChange={handleChange}
          />
        </label>
      </p>
      <p>
        <label>
          Mi canción favorita:{" "}
          <input
            name="cancionFavorita"
            value={valores.cancionFavorita}
            onChange={handleChange}
          />
        </label>
      </p>
      <p>
        <label>
          Descripción:
          <br />
          <textarea
            name="descripcion"
            rows={3}
            value={valores.descripcion}
            onChange={handleChange}
          />
        </label>
      </p>
      <Boton type="submit">{inicial ? "Guardar cambios" : "Añadir"}</Boton>{" "}
      <Boton onClick={onCancelar}>Cancelar</Boton>
    </form>
  );
}
