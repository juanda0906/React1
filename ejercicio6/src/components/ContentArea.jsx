import "../Styles/ContentArea.css";

function ContentArea({ seccion }) {
  return (
    <div className="content-area">
      {seccion === "workouts" && (
        <div>
          <h2>Workouts</h2>
          <p>Aquí van tus rutinas de entrenamiento.</p>
        </div>
      )}
      {seccion === "exercises" && (
        <div>
          <h2>Exercises</h2>
          <p>Aquí van tus ejercicios.</p>
        </div>
      )}
      {!seccion && <span className="content-titulo">Content Area</span>}
    </div>
  );
}

export default ContentArea;