import React, { createContext, useState } from 'react';

export const ShopContext = createContext();

export const ShopProvider = ({ children }) => {
    const [cart, setCart] = useState({});

    const addToCart = (cartKey, itemDetails) => {
        setCart((prevCart) => {
            const updatedCart = { ...prevCart };

            if (updatedCart[cartKey]) {
                updatedCart[cartKey].quantity += itemDetails.quantity || 1; // Add specified quantity or default to 1
            } else {
                updatedCart[cartKey] = { ...itemDetails, quantity: itemDetails.quantity || 1 };
            }

            return updatedCart;
        });
    };

    const updateItemQuantity = (cartKey, quantity) => {
        setCart((prevCart) => {
            const updatedCart = { ...prevCart };

            if (updatedCart[cartKey]) {
                if (quantity <= 0) {
                    delete updatedCart[cartKey]; // Remove item if quantity is zero or less
                } else {
                    updatedCart[cartKey].quantity = quantity; // Update quantity if valid
                }
            }

            return updatedCart;
        });
    };

    const removeFromCart = (cartKey) => {
        setCart((prevCart) => {
            const updatedCart = { ...prevCart };
            delete updatedCart[cartKey];
            return updatedCart;
        });
    };

    const clearCart = () => {
        setCart({});
    };

    const getTotalCartItems = () => {
        return Object.values(cart).reduce((acc, item) => acc + item.quantity, 0);
    };

    return (
        <ShopContext.Provider value={{ cart, addToCart, updateItemQuantity, removeFromCart, clearCart, getTotalCartItems }}>
            {children}
        </ShopContext.Provider>
    );
};
