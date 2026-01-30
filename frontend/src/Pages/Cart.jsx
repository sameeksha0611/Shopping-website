// Cart.jsx
import React, { useContext } from 'react';
import { ShopContext } from '../Context/ShopContext';
import Navbar from '../components/Navbar/Navbar';
import Footer from '../components/Footer/Footer';
import { Link } from 'react-router-dom';
// import Checkout from '../components/Checkout/Checkout';

const Cart = () => {
  const { cart, removeFromCart } = useContext(ShopContext);

  // Function to calculate the total price
  const calculateTotal = () => {
    return Object.values(cart).reduce((acc, item) => acc + item.price * item.quantity, 0);
  };

  // Total amount function for the cart totals section
  const getTotalCartAmount = () => {
    return calculateTotal();
  };

  return (
    <>
      <Navbar />
      <div className="container mt-5">
        <h1 className="text-center mb-4">Shopping Cart</h1>

        {Object.keys(cart).length === 0 ? (
          <p className="text-center">Your cart is empty</p>
        ) : (
          <table className="table table-striped">
            <thead>
              <tr>
                <th>Product</th>
                <th>Price</th>
                <th>Size</th>
                <th>Quantity</th>
                <th>Total</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {Object.entries(cart).map(([cartKey, item]) => (
                <tr key={cartKey}>
                  <td>{item.name}</td>
                  <td>Rs{item.price.toFixed(2)}</td>
                  <td>{item.size}</td>
                  <td>{item.quantity}</td>
                  <td>Rs{(item.price * item.quantity).toFixed(2)}</td>
                  <td>
                    <button
                      className="btn btn-danger"
                      onClick={() => removeFromCart(cartKey)}
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {Object.keys(cart).length > 0 && (
          <h3 className="text-center mt-4">Total: Rs{calculateTotal().toFixed(2)}</h3>
        )}

        {/* Additional Cart Totals and Promo Code Section */}
        <div className="cartitems-down">
          <div className="cartitems-total">
            <h3>Cart Totals</h3>
            <div>
              <div className="cartitems-total-item">
                <p>Subtotal</p>
                <p>Rs{getTotalCartAmount().toFixed(2)}</p>
              </div>
              <hr />
              <div className="cartitems-total-item">
                <p>Shipping Fee</p>
                <p>Free</p>
              </div>
              <hr />
              <div className="cartitems-total-item">
                <h3>Total</h3>
                <h3>Rs{getTotalCartAmount().toFixed(2)}</h3>
              </div>
            </div>
            <button className="btn btn-danger w-100"><Link to='/checkout'>Proceed to Checkout</Link></button>
          </div>
          {/* <div className="cartitems-promocode">
            <p>If you have a promo code, enter it here:</p>
            <div className="cartitems-promobox">
              <input type="text" placeholder="Promo code" />
              <button className="btn btn-primary">Submit</button>
            </div>
          </div> */}
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Cart;
