import React from "react";

// Componente que usa prop children + prop nombre
export default function Saludo({ children, nombre }) {
  return (
    <>
      <h2>{children} {nombre}</h2>
    </>
  );
}