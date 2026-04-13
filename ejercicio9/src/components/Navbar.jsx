import "../styles/Navbar.css";

function Navbar() {
  const links = ["Lorem", "Ipsum", "Dolor", "Sit", "Amet"];

  return (
    <nav className="navbar">
      {links.map((link, index) => (
        <a key={index} href="#">{link}</a>
      ))}
    </nav>
  );
}

export default Navbar;