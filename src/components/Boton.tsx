import type { ButtonHTMLAttributes } from "react";

// Botón propio: acepta todo lo de un <button> normal (onClick, disabled...)
// y además una prop nueva: icono.
interface BotonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icono?: string;
}

export function Boton({ icono, children, type = "button", ...props }: BotonProps) {
  return (
    <button type={type} {...props}>
      {icono && `${icono} `}
      {children}
    </button>
  );
}
