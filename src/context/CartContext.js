import { createContext, useState, useContext } from "react";

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  const addToCart = (product, qty = 1) => { // TAMBAH qty disini
    console.log("1. MASUK CONTEXT:", product.title, "Qty:", qty)
    setCart(prevCart => {
    const exist = prevCart.find(item => item.id === product.id);
    let newCart;
    if(exist){
      newCart = prevCart.map(item => 
        item.id === product.id ? {...item, qty: item.qty + qty} : item
      );
    } else {
      newCart = [...prevCart, {...product, qty: qty}];
    }
    console.log("2. CART BARU:", newCart) // <-- TAMBAH INI
    return newCart;
  });
    console.log("3. CART SETELAH DITAMBAH:", cart);
    alert(`${product.title} x${qty} ditambahkan ke keranjang`);
  };

  const updateQty = (id, qty) => {
    console.log("1. UPDATE QTY:", id, qty);
    if(qty <= 0){
      removeFromCart(id);
    } else {
      setCart(prevCart => 
        prevCart.map(item => item.id === id ? {...item, qty} : item)
      );
    }
  };

  const removeFromCart = (id) => {
    setCart(prevCart => prevCart.filter(item => item.id !== id));
  };

  const totalPrice = cart.reduce((total, item) => total + item.price * item.qty, 0);
  const totalItems = cart.reduce((total, item) => total + item.qty, 0);

  return (
    <CartContext.Provider value={{ cart, setCart, addToCart, updateQty, removeFromCart, totalPrice, totalItems }}>
      {children}
    </CartContext.Provider>
  );
};