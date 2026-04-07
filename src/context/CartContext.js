import React, { createContext, useContext, useMemo, useState } from 'react';
import { initialOrders } from '../data/mockData';

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cartItems, setCartItems] = useState([]);
  const [orders, setOrders] = useState(initialOrders);

  const addToCart = (product, quantity) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);

      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }

      return [...prev, { ...product, quantity }];
    });
  };

  const changeQuantity = (id, delta) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const total = useMemo(() => {
    return cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }, [cartItems]);

  const placeOrder = (checkoutData) => {
    const newOrder = {
      id: `PED-${Date.now()}`,
      itemsCount: cartItems.reduce((sum, item) => sum + item.quantity, 0),
      total,
      status: 'Confirmado',
      deliveryAddress: checkoutData.fullAddress,
      paymentMethod: checkoutData.paymentMethod,
    };

    setOrders((prev) => [newOrder, ...prev]);
    setCartItems([]);

    return newOrder;
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        orders,
        addToCart,
        changeQuantity,
        clearCart,
        total,
        placeOrder,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}