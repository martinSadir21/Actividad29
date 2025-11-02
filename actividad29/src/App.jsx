import React from "react";
import Saludo from "./Saludo.jsx";

export default function App() {
  return (
    <>
      {/* children = "Hola", nombre = "Juan" */}
      <Saludo nombre="Juan">Hola</Saludo>
      {/* children = "Hola", nombre = "Martin" */}
      <Saludo nombre="Martín">Hola</Saludo>
      {/* children = "Bienvenido", nombre = "Ana" */}
      <Saludo nombre="Ana">Bienvenido</Saludo>
      
    </>
  );
}
