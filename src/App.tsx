import { useEffect, useMemo, useState } from "react";
import { api } from "./api.ts";
import type { Album, NuevoAlbum } from "./tipos.ts";
import { AlbumCard } from "./components/AlbumCard.tsx";
import { AlbumForm } from "./components/AlbumForm.tsx";
import { Boton } from "./components/Boton.tsx";
import { Modal } from "./components/Modal.tsx";

const CLAVE_FAVORITO = "mitski-favorito";

function leerFavorito(): number | null {
  const guardado = localStorage.getItem(CLAVE_FAVORITO);
  return guardado ? Number(guardado) : null;
}

export default function App() {
  const [albumes, setAlbumes] = useState<Album[]>([]);
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [busqueda, setBusqueda] = useState("");
  const [orden, setOrden] = useState("antiguos");
  const [favorito, setFavorito] = useState<number | null>(leerFavorito);

  const [modalAbierto, setModalAbierto] = useState(false);
  const [enEdicion, setEnEdicion] = useState<Album | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function cargar() {
      try {
        const datos = await api.listar(controller.signal);
        setAlbumes(datos);
      } catch (err) {
        if (err instanceof Error && err.name !== "AbortError")
          setError(err.message);
      } finally {
        setCargando(false);
      }
    }

    cargar();
    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (favorito === null) localStorage.removeItem(CLAVE_FAVORITO);
    else localStorage.setItem(CLAVE_FAVORITO, String(favorito));
  }, [favorito]);

  const visibles = useMemo(() => {
    const texto = busqueda.toLowerCase();
    const filtrados = albumes.filter(
      (a) =>
        a.titulo.toLowerCase().includes(texto) ||
        a.cancionMasEscuchada.toLowerCase().includes(texto) ||
        a.cancionFavorita.toLowerCase().includes(texto),
    );
    return filtrados.sort((a, b) =>
      orden === "antiguos" ? a.anio - b.anio : b.anio - a.anio,
    );
  }, [albumes, busqueda, orden]);

  const albumFavorito = albumes.find((a) => a.id === favorito);

  function abrirNuevo() {
    setEnEdicion(null);
    setModalAbierto(true);
  }

  function abrirEditar(album: Album) {
    setEnEdicion(album);
    setModalAbierto(true);
  }

  function cerrarModal() {
    setModalAbierto(false);
    setEnEdicion(null);
  }

  async function guardar(datos: NuevoAlbum) {
    try {
      if (enEdicion) {
        const actualizado = await api.actualizar(enEdicion.id, datos);
        setAlbumes(
          albumes.map((a) => (a.id === actualizado.id ? actualizado : a)),
        );
      } else {
        const creado = await api.crear(datos);
        setAlbumes([...albumes, creado]);
      }
      cerrarModal();
    } catch (err) {
      setError((err as Error).message);
    }
  }

  async function borrar(id: number) {
    if (!window.confirm("¿Seguro que quieres borrar este álbum?")) return;
    try {
      await api.eliminar(id);
      setAlbumes(albumes.filter((a) => a.id !== id));
      if (favorito === id) setFavorito(null);
    } catch (err) {
      setError((err as Error).message);
    }
  }

  function cambiarFavorito(id: number) {
    setFavorito(favorito === id ? null : id);
  }

  return (
    <main>
      <h1>Discografía de Mitski</h1>

      <p>
        Álbum favorito:{" "}
        <div>{albumFavorito ? albumFavorito.titulo : "ninguno"}</div>
      </p>

      <p>
        <div>
          Buscar:{" "}
          <input
            value={busqueda}
            onChange={(e) => setBusqueda(e.target.value)}
            placeholder="Título o canción…"
          />
        </div>{" "}
        <div>
          Ordenar:{" "}
          <select value={orden} onChange={(e) => setOrden(e.target.value)}>
            <option value="antiguos">Más antiguos primero</option>
            <option value="recientes">Más recientes primero</option>
          </select>
        </div>{" "}
        <Boton onClick={abrirNuevo}>Nuevo álbum</Boton>
      </p>

      <Modal
        abierto={modalAbierto}
        titulo={enEdicion ? "Editar álbum" : "Nuevo álbum"}
      >
        <AlbumForm
          inicial={enEdicion}
          onGuardar={guardar}
          onCancelar={cerrarModal}
        />
      </Modal>

      {error && <p role="alert">Error: {error}</p>}

      <p>
        Mostrando {visibles.length} de {albumes.length} álbumes
      </p>

      {cargando ? (
        <p>Cargando…</p>
      ) : visibles.length === 0 ? (
        <p>No hay álbumes que coincidan con «{busqueda}».</p>
      ) : (
        visibles.map((a) => (
          <AlbumCard
            key={a.id}
            album={a}
            esFavorito={a.id === favorito}
            onEditar={abrirEditar}
            onBorrar={borrar}
            onFavorito={cambiarFavorito}
          />
        ))
      )}
    </main>
  );
}
