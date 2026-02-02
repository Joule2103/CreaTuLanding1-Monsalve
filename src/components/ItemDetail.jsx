import ItemCount from "./ItemCount";

const ItemDetail = ({ product }) => {
  if (!product) return <p>Cargando...</p>;

  return (
    <div style={{ padding: "2rem" }}>
      <h2>{product.name}</h2>
      <p>Precio: ${product.price}</p>
      <ItemCount />
    </div>
  );
};

export default ItemDetail;
