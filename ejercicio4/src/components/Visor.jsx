import "../styles/Visor.css";

function Visor({ imagen, nombre }) {
  return (
    <div className="visor">
      <img src={imagen} alt={nombre} />
    </div>
  );
}

export default Visor;