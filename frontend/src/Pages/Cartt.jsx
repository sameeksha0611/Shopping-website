// cartItems.jsx
import React, { useContext } from 'react';
import './CartItems.css';
import remove_icon from '../Assets/cart_cross_icon.png';
import { ShopContext } from '../../Context/ShopContext';

const CartItems = () => {
    const { getTotalCartAmount, all_product, cartItems, removeFromCart } = useContext(ShopContext);

    return (
        <div className='cartitems'>
            <div className="cartitems-format-main">
                <p>Products</p>
                <p>Title</p>
                <p>Size</p>
                <p>Price</p>
                <p>Quantity</p>
                <p>Total</p>
                <p>Remove</p>
            </div>
            <hr />

            {/* Iterate over the cart items */}
            {Object.keys(cartItems).map((key) => {
                if (cartItems[key] > 0) {
                    const [itemId, size] = key.split('-'); // Split the key into itemId and size
                    const product = all_product.find((p) => p.id === Number(itemId)); // Find the product by ID

                    if (product) {
                        return (
                            <div key={key}>
                                <div className="cartitems-format cartitems-format-main">
                                    <img src={product.image} alt={product.name} className='carticon-product-icon' />
                                    <p>{product.name}</p>
                                    <p>{size}</p> {/* Display size */}
                                    <p>Rs{product.new_price}</p>
                                    <button className='cartitems-quantity'>{cartItems[key]}</button>
                                    <p>Rs{product.new_price * cartItems[key]}</p>
                                    <img
                                        className="cartitems-remove-icon"
                                        src={remove_icon}
                                        onClick={() => removeFromCart(itemId, size)} // Pass itemId and size
                                        alt="Remove"
                                    />
                                </div>
                                <hr />
                            </div>
                        );
                    }
                }
                return null;
            })}

            <div className="cartitems-down">
                <div className="cartitems-total">
                    <h1>Cart Totals</h1>
                    <div>
                        <div className="cartitems-total-item">
                            <p>Subtotal</p>
                            <p>Rs{getTotalCartAmount()}</p>
                        </div>
                        <hr />
                        <div className="cartitems-total-item">
                            <p>Shipping Fee</p>
                            <p>Free</p>
                        </div>
                        <hr />
                        <div className="cartitems-total-item">
                            <h3>Total</h3>
                            <h3>Rs{getTotalCartAmount()}</h3>
                        </div>
                    </div>
                    <button>PROCEED TO CHECKOUT</button>
                </div>
            </div>
        </div>
    );
};

export default CartItems;