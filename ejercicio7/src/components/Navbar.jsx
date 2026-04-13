import "../styles/Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      <span className="marca">Material Blog</span>
      <div className="links">
        <a href="#">Login</a>
        <a href="#">Home</a>
        <a href="#">Dashboard</a>
        <a href="#">LogOut</a>
      </div>
    </nav>
  );
}

export default Navbar;