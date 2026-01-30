import React, { useEffect, useState } from 'react';
import axios from 'axios';
import './UserDetails.css';

const UserDetails = () => {
    const [orders, setOrders] = useState([]);
    const [filteredOrders, setFilteredOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        const fetchAllOrdersWithUserDetails = async () => {
            try {
                const response = await axios.get('http://localhost:3000/api/v1/orders/all');
                setOrders(response.data);
                setFilteredOrders(response.data);
            } catch (err) {
                console.error('Error fetching orders:', err);
                setError(err.response?.data?.message || 'Failed to fetch orders. Please try again.');
            } finally {
                setLoading(false);
            }
        };

        fetchAllOrdersWithUserDetails();
    }, []);

    const handleSearch = (event) => {
        const term = event.target.value.toLowerCase();
        setSearchTerm(term);
        const filtered = orders.filter(order => order.userDetails?.name.toLowerCase().includes(term));
        setFilteredOrders(filtered);
    };

    if (loading) return <p>Loading...</p>;
    if (error) return <p>{error}</p>;

    return (
        <div className="user-details container mt-5">
            <h2>Orders</h2>
            <input
                type="text"
                placeholder="Search by name"
                value={searchTerm}
                onChange={handleSearch}
                className="search-bar"
            />
            {filteredOrders.length > 0 ? (
                <div className="orders-list">
                    {filteredOrders.map(order => (
                        <div key={order._id} className="order-info">
                            <div className="details">
                                <h4>{order.userDetails?.name}</h4>
                                <p><strong>Email:</strong> {order.userDetails?.email}</p>
                                <p><strong>Phone:</strong> {order.userDetails?.phone}</p>
                                <p><strong>Address:</strong> {order.userDetails?.address}</p>
                                <p><strong>City:</strong> {order.userDetails?.city}</p>
                                <p><strong>Postal Code:</strong> {order.userDetails?.postalCode}</p>
                                <p><strong>Order ID:</strong> {order._id}</p>
                                <p><strong>Total:</strong> ${order.total.toFixed(2)}</p>

                                {/* Render Cart Details */}
                                <h5>Cart Items:</h5>
                                <ul>
                                    {Object.entries(order.cart).map(([key, item]) => (
                                        <li key={key}>
                                            <p><strong>{item.name}:</strong> {item.quantity} @ ${item.price.toFixed(2)} each</p>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <p>No orders available.</p>
            )}
        </div>
    );
};

export default UserDetails;
