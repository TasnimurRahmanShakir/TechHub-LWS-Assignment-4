import { createContext, useContext, useEffect, useState } from "react";
import { api } from "../utils/api";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchCart = async () => {
    try {
      const response = await api.getCart();
      if (response.success) {
        setCartItems(response.data);
      }
    } catch (error) {
      console.error("Failed to fetch cart", error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  const addToCart = async (productId, quantity = 1) => {
    try {
      // Optimistic Update
      const res = await api.addToCart(productId, quantity);
      if (res.success) {
        await fetchCart();
        return true;
      }
    } catch (error) {
      console.error("Add to cart failed", error);
    }
    return false;
  };

  const removeFromCart = async (cartId) => {
    try {
      setCartItems((prev) => prev.filter((item) => item.id !== cartId));
      await api.removeFromCart(cartId);
    } catch (error) {
      console.error("Remove from cart failed", error);
      fetchCart();
    }
  };

  const updateQuantity = async (cartId, newQuantity, stock) => {
    if (newQuantity < 1 || newQuantity > stock) return;

    // Optimistic Update
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === cartId ? { ...item, quantity: newQuantity } : item
      )
    );

    try {
      await api.updateCartQuantity(cartId, newQuantity);
    } catch (error) {
      fetchCart();
    }
  };

  const getItemInCart = (productId) => {
    return cartItems.find((item) => item.productId === productId);
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        getItemInCart,
        cartCount: cartItems.length,
        isLoading,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
