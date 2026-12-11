import type { ButtonHTMLAttributes } from "react";

interface BotonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  icono?: string;
}

export function Boton({
  icono,
  children,
  type = "button",
  ...props
}: BotonProps) {
  return (
    <button type={type} {...props}>
      {icono && `${icono} `}
      {children}
    </button>
  );
}
