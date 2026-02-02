import { Link } from "react-router-dom";
import CartWidget from "./CartWidget";

const NavBar = () => {
  return (
    <nav style={{ display: "flex", gap: "1rem", padding: "1rem", backgroundColor: "#222", color: "#fff" }}>
      <Link to="/" style={{ color: "white" }}>MiTienda</Link>
      <Link to="/category/remeras" style={{ color: "white" }}>Remeras</Link>
      <Link to="/category/pantalones" style={{ color: "white" }}>Pantalones</Link>
      <Link to="/category/zapatillas" style={{ color: "white" }}>Zapatillas</Link>
      <CartWidget />
    </nav>
  );
};

export default NavBar;
