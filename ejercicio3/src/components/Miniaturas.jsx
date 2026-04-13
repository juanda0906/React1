import "../Styles/Miniaturas.css";

function Miniaturas({ imagenes, alSeleccionar }) {
  return (
    <div className="miniaturas">
      {imagenes.map((img, index) => (
        <img
          key={index}
          src={img}
          alt={`miniatura ${index + 1}`}
          onClick={() => alSeleccionar(img)}
        />
      ))}
    </div>
  );
}

export default Miniaturas;