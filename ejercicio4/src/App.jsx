import { useState } from "react";
import "./styles/App.css";
import Titulo from "./components/Titulo";
import Navegacion from "./components/Navegacion";
import Visor from "./components/Visor";

import africa from "./image/africa.jpg";
import australia from "./image/australia.jpg";
import sudamerica from "./image/sudamerica.jpg";

const continentes = [
  { nombre: "Africa", imagen: africa },
  { nombre: "Australia", imagen: australia },
  { nombre: "South America", imagen: sudamerica },
];

function App() {
  const [seleccionado, setSeleccionado] = useState(continentes[0]);

  return (
    <div className="app">
      <Titulo />
      <Navegacion
        continentes={continentes}
        seleccionado={seleccionado.nombre}
        alSeleccionar={setSeleccionado}
      />
      <Visor imagen={seleccionado.imagen} nombre={seleccionado.nombre} />
    </div>
  );
}

export default App;