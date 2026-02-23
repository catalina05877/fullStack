import { Link } from "react-router-dom";
import { useState } from "react";

export default function Navbar({ brand }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav style={styles.nav}>
      <h2 style={styles.brand}>{brand}</h2>

      {/* Botón hamburguesa para móvil */}
      <button
        style={styles.hamburger}
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle menu"
      >
        <span style={styles.bar} />
        <span style={styles.bar} />
        <span style={styles.bar} />
      </button>

      {/* Menú de navegación */}
      <ul style={{ ...styles.ul, ...(menuOpen ? styles.ulOpen : {}) }}>
        <li>
          <Link to="/" style={styles.link} onClick={() => setMenuOpen(false)}>
            Inicio
          </Link>
        </li>
        <li>
          <Link to="/products" style={styles.link} onClick={() => setMenuOpen(false)}>
            Productos
          </Link>
        </li>
        <li>
          <Link to="/contact" style={styles.link} onClick={() => setMenuOpen(false)}>
            Contacto
          </Link>
        </li>
      </ul>
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "1rem 2rem",
    backgroundColor: "#1a1a2e",
    color: "#fff",
    position: "relative",
    flexWrap: "wrap",
    boxShadow: "0 2px 10px rgba(0,0,0,0.4)",
  },
  brand: {
    margin: 0,
    fontSize: "1.5rem",
    color: "#e94560",
    letterSpacing: "1px",
  },
  ul: {
    listStyle: "none",
    display: "flex",
    gap: "1.5rem",
    margin: 0,
    padding: 0,

    // En pantallas pequeñas se oculta por defecto
    // (controlado con estado menuOpen)
    "@media (max-width: 768px)": {
      display: "none",
    },
  },
  // Clase aplicada cuando el menú está abierto en móvil
  ulOpen: {
    flexDirection: "column",
    width: "100%",
    gap: "0.5rem",
    paddingTop: "1rem",
    paddingBottom: "0.5rem",
  },
  link: {
    color: "#ccc",
    textDecoration: "none",
    fontSize: "1rem",
    padding: "0.4rem 0.8rem",
    borderRadius: "6px",
    transition: "background 0.2s, color 0.2s",
    display: "inline-block",
  },
  hamburger: {
    display: "none",
    flexDirection: "column",
    gap: "5px",
    background: "none",
    border: "none",
    cursor: "pointer",
    padding: "4px",

    // Mostrar solo en móvil — necesitas manejar esto con CSS externo
    // o con un hook useWindowSize. Ver nota abajo.
  },
  bar: {
    display: "block",
    width: "25px",
    height: "3px",
    backgroundColor: "#fff",
    borderRadius: "3px",
  },
};