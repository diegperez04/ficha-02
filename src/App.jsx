import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import Lista from "./Componentes/Lista";
import Tarjeta from "./Componentes/Tarjeta";
import ListaDos from "./Componentes/ListaDos";
import "./App.css";

function App() {
  return (
    <div className="">
      <div className="row">
        <div className="col">
          <Lista />
        </div>
        <div className="col">
          <ListaDos />
        </div>
      </div>

      <Tarjeta />
    </div>
  );
}

export default App;
