import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom'; // Import useNavigate
import Navbar from '../Navbar/Navbar';
import Footer from '../Footer/Footer';
import { ShopContext } from '../../Context/ShopContext';
import './Checkout.css'; // Ensure you have styles for the modal

const Checkout = () => {
    const { cart } = useContext(ShopContext);
    const [promoCode, setPromoCode] = useState('');
    const [promoApplied, setPromoApplied] = useState(false);

    const navigate = useNavigate(); // Initialize useNavigate

    // State for order success message
    const [orderSuccess, setOrderSuccess] = useState(false);

    // Function to calculate the total price
    const calculateTotal = () => {
        return Object.values(cart).reduce((acc, item) => acc + item.price * item.quantity, 0);
    };

    const handleApplyPromoCode = () => setPromoApplied(true);
    const handleRemovePromoCode = () => {
        setPromoApplied(false);
        setPromoCode('');
    };

    const subtotal = calculateTotal();
    const shipping = 0; // Assuming free shipping
    //const tax = 5.00; // Example tax
    const total = subtotal + shipping;

    const handlePlaceOrder = () => {
        // Navigate to the order page
        navigate('/order');
    };

    return (
        <>
            <Navbar />
            <div className="checkout-container container mt-5">
                <h1 className="text-center mb-4">Checkout</h1>

                {/* Breadcrumb Navigation */}
                <nav aria-label="breadcrumb">
                    <ol className="breadcrumb">
                        <li className="breadcrumb-item"><a href="/">Home</a></li>
                        <li className="breadcrumb-item"><a href="/cart">Cart</a></li>
                        <li className="breadcrumb-item active" aria-current="page">Checkout</li>
                    </ol>
                </nav>

                <div className="row">
                    {/* Right Section - Order Summary */}
                    <div className="col-md-5">
                        <div className="order-summary card shadow-sm p-3">
                            <h3 className="section-title">Order Summary</h3>
                            <div className="summary-item">
                                <p>Subtotal</p>
                                <p>Rs{subtotal.toFixed(2)}</p>
                            </div>
                            <hr />
                            <div className="summary-item">
                                <p>Shipping</p>
                                <p>Rs{shipping.toFixed(2)}</p>
                            </div>
                            <hr />
                            {/* <div className="summary-item">
                                <p>Tax</p>
                                <p>Rs{tax.toFixed(2)}</p>
                            </div>
                            <hr /> */}
                            <div className="summary-item">
                                <h3>Total</h3>
                                <h3>Rs{total.toFixed(2)}</h3>
                            </div>

                            {/* Place Order Button */}
                            <button
                                className="btn btn-danger w-100 mt-4"
                                onClick={handlePlaceOrder}
                            >
                                Place Order
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Order Success Message */}
            {orderSuccess && (
                <div className="alert alert-success text-center mt-4">
                    Ordered successfully!
                </div>
            )}

            <Footer />
        </>
    );
};

export default Checkout;
