import CartWidget from "./CartWidget";

const NavBar = () => {
  return (
    <nav style={{ display: "flex", justifyContent: "space-between", padding: "1rem", backgroundColor: "#222", color: "#fff" }}>
      <h2>MiTienda</h2>

      <ul style={{ display: "flex", gap: "1rem", listStyle: "none" }}>
        <li>Inicio</li>
        <li>Productos</li>
        <li>Contacto</li>
      </ul>

      <CartWidget />
    </nav>
  );
};

export default NavBar;
