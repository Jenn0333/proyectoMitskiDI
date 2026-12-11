import type { ReactNode } from "react";

interface ModalProps {
  abierto: boolean;
  titulo: string;
  children: ReactNode;
}

export function Modal({ abierto, titulo, children }: ModalProps) {
  if (!abierto) return null;

  return (
    <section>
      <hr />
      <h2>{titulo}</h2>
      {children}
      <hr />
    </section>
  );
}
