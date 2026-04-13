import "../Styles/LeftNav.css";

function LeftNav({ seccion, alSeleccionar }) {
  return (
    <div className="leftnav">
      <button className={seccion === "workouts" ? "activo" : ""} onClick={() => alSeleccionar("workouts")}>
        Workouts
      </button>
      <button className={seccion === "exercises" ? "activo" : ""} onClick={() => alSeleccionar("exercises")}>
        Exercises
      </button>
      <span className="leftnav-titulo">Left Nav</span>
    </div>
  );
}

export default LeftNav;