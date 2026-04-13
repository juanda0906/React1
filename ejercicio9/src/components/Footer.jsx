import "../styles/Footer.css";

function Footer() {
  const links = ["Inicio", "Phasellus", "Luctus", "Ipsum", "Proin", "Placerat"];

  return (
    <footer className="footer">
      <div className="footer-links">
        {links.map((link, i) => (
          <span key={i}>
            <a href="#">{link}</a>
            {i < links.length - 1 && " | "}
          </span>
        ))}
      </div>
      <span className="copyright">© Copyright Lorem ipsum</span>
    </footer>
  );
}

export default Footer;