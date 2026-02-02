const products = [
  { id: "1", name: "Remera", price: 50, category: "remeras" },
  { id: "2", name: "Remera (Niños)", price: 45, category: "remeras" },
  { id: "3", name: "Pantalón", price: 80, category: "pantalones" },
  { id: "4", name: "Zapatillas", price: 120, category: "zapatillas" },
];

export const getProducts = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(products);
    }, 800);
  });
};

export const getProductById = (id) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(products.find(prod => prod.id === id));
    }, 800);
  });
};
