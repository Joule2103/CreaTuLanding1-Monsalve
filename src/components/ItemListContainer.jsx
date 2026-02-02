import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getProducts } from "../data/products";
import ItemList from "./ItemList";

const ItemListContainer = () => {
  const [products, setProducts] = useState([]);
  const { categoryId } = useParams();

  useEffect(() => {
    getProducts().then((data) => {
      if (categoryId) {
        setProducts(data.filter(prod => prod.category === categoryId));
      } else {
        setProducts(data);
      }
    });
  }, [categoryId]);

  return <ItemList products={products} />;
};

export default ItemListContainer;
