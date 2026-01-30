// OrderSummaryPage.jsx
import React, { useState, useContext } from 'react';
import { ShopContext } from '../../Context/ShopContext';
import axios from 'axios';
import './OrderSummaryPage.css';
import Navbar from '../Navbar/Navbar';

const OrderSummaryPage = () => {
    const { cart } = useContext(ShopContext);
    const [userDetails, setUserDetails] = useState({
        name: '',
        email: '',
        phone: '',
        address: '',
        city: '',
        postalCode: '',
    });

    const [orderSuccess, setOrderSuccess] = useState(false);
    const [emailSent, setEmailSent] = useState(false);
    const [error, setError] = useState('');

    // Function to calculate total price
    const calculateTotal = () => {
        return Object.values(cart).reduce((acc, item) => acc + item.price * item.quantity, 0);
    };

    const total = calculateTotal();

    const handleSubmit = async (e) => {
        e.preventDefault();
        const orderData = {
            userDetails,
            cart,
            total,
        };

        try {
            const response = await axios.post('http://localhost:3000/api/v1/orders', orderData);
            console.log("Order placed with response: ", response.data);
            if (response.data.emailSent) {
                setOrderSuccess(true);
                setEmailSent(true);
            } else {
                setOrderSuccess(false);
                setEmailSent(false);
            }
            // Reset user details after successful order
            setUserDetails({
                name: '',
                email: '',
                phone: '',
                address: '',
                city: '',
                postalCode: '',
            });
        } catch (err) {
            console.error('Error placing order:', err);
            setError('Failed to place order. Please try again.');
            setEmailSent(false);
        }
    };


    return (
        <>
            <Navbar />
            <div className="order-summary-page container mt-5">
                <h2>Order Summary</h2>
                <div className="order-items">
                    {Object.entries(cart).map(([productId, item]) => (
                        <div key={productId} className="order-item">
                            <p>{item.name} (x{item.quantity})</p>
                            <p>Rs{(item.price * item.quantity).toFixed(2)}</p>
                        </div>
                    ))}
                </div>
                <h3>Total: Rs{total.toFixed(2)}</h3>

                <h2>Enter Your Details</h2>
                <form onSubmit={handleSubmit}>
                    {/* Input fields for user details */}
                    {['name', 'email', 'phone', 'address', 'city', 'postalCode'].map((field) => (
                        <div className="form-group" key={field}>
                            <label>{field.charAt(0).toUpperCase() + field.slice(1)}</label>
                            <input
                                type={field === 'email' ? 'email' : 'text'}
                                className="form-control"
                                value={userDetails[field]}
                                onChange={(e) => setUserDetails({ ...userDetails, [field]: e.target.value })}
                                required
                            />
                        </div>
                    ))}
                    <button type="submit" className="btn btn-primary">Submit</button>
                </form>
                {orderSuccess && emailSent && (
                    <div className="alert alert-success text-center mt-4">
                        Order placed successfully! An email has been sent to {userDetails.email}.
                    </div>
                )}
                {error && (
                    <div className="alert alert-danger text-center mt-4">
                        {error}
                    </div>
                )}
            </div>
        </>
    );
};

export default OrderSummaryPage;
