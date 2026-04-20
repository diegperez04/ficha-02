import { useState } from "react";

function ListaDos() {
  const Colores = [{ nombre: "Azul" }, { nombre: "Rojo" }, { nombre: "Verde" }];
  const [Mostrar, setMostrar] = useState(false);

  return (
    <div className="bg-dark tamañodos mx-auto">
      <h1 className="fs-5 text-white mt-2 pt-4 text-center">
        Lista de Colores
      </h1>
      <button onClick={() => setMostrar(!Mostrar)}>
        {Mostrar ? "Ocultar" : "Mostrar"}
      </button>
      {Mostrar && (
        <ul>
          {Colores.map((Color, index) => (
            <li className="text-white" key={index}>
              {Color.nombre}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default ListaDos;
