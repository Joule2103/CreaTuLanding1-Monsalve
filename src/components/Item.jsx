import { Link } from "react-router-dom";

const Item = ({ id, name, price }) => {
  return (
    <div style={{ border: "1px solid gray", margin: "1rem", padding: "1rem" }}>
      <h3>{name}</h3>
      <p>Precio: ${price}</p>
      <Link to={`/item/${id}`}>Ver detalle</Link>
    </div>
  );
};

export default Item;
