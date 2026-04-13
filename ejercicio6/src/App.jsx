import { useState } from "react";
import "./App.css";
import TopNav from "./components/TopNav";
import SubNav from "./components/SubNav";
import LeftNav from "./components/LeftNav";
import ContentArea from "./components/ContentArea";

function App() {
  const [seccion, setSeccion] = useState(null);

  return (
    <div className="app">
      <TopNav />
      <SubNav />
      <div className="cuerpo">
        <LeftNav seccion={seccion} alSeleccionar={setSeccion} />
        <ContentArea seccion={seccion} />
      </div>
    </div>
  );
}

export default App;   