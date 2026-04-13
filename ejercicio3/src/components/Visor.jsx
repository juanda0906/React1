import "../Styles/Visor.css";

function Visor({ imagen }) {
  return (
    <div className="visor">
      <img src={imagen} alt="imagen principal" />
    </div>
  );
}

export default Visor;