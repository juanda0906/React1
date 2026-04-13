import "../Styles/SubNav.css";

function SubNav() {
  return (
    <div className="subnav">
      <div className="subnav-links">
        <a href="#">🏠 Home</a>
        <a href="#">+ New Workout</a>
        <a href="#">+ New Exercise</a>
      </div>
      <span className="subnav-titulo">Sub Nav</span>
    </div>
  );
}

export default SubNav;