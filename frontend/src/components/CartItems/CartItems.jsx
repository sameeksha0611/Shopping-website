import React, { useContext } from 'react';
import './CartItems.css';
import remove_icon from '../Assets/cart_cross_icon.png';
import { ShopContext } from '../../Context/ShopContext';
import Navbar from '../Navbar/Navbar';
import Footer from '../Footer/Footer';

const CartItems = () => {
  const { getTotalCartAmount, all_product, cartItems, removeFromCart } = useContext(ShopContext);

  return (
    <>
      <div className='container mt-5'>
        <h1 className="text-center mb-4">Shopping Cart</h1>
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
              const [itemId, size] = key.split('-'); // Split key to get product ID and size
              const product = all_product.find((p) => p._id === itemId); // Find product by ID

              if (product) {
                return (
                  <div key={key}>
                    <div className="cartitems-format cartitems-format-main">
                      <img src={`/upload/${product.image}`} alt={product.name} className='carticon-product-icon' />
                      <p>{product.name}</p>
                      <p>{size}</p> {/* Display size */}
                      <p>Rs{product.newPrice}</p> {/* Display new price */}
                      <button className='cartitems-quantity'>{cartItems[key]}</button> {/* Display quantity */}
                      <p>Rs{product.newPrice * cartItems[key]}</p> {/* Total price per item */}
                      <img
                        className="cartitems-remove-icon"
                        src={remove_icon}
                        onClick={() => removeFromCart(itemId, size)} // Pass itemId and size for removal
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
              <h3>Cart Totals</h3>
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
              <button className="btn btn-danger w-100">Proceed to Checkout</button>
            </div>
            <div className="cartitems-promocode">
              <p>If you have a promo code, enter it here:</p>
              <div className="cartitems-promobox">
                <input type="text" placeholder='Promo code' />
                <button className="btn btn-primary">Submit</button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CartItems;
