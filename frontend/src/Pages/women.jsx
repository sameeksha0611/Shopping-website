import React, { useEffect, useState, useContext } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";
import { ShopContext } from '../Context/ShopContext';

const Women = () => {
    const [items, setItems] = useState([]);
    const { addToCart, setAllProduct } = useContext(ShopContext);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchItems = async () => {
            try {
                const response = await axios.get('http://localhost:3000/api/v1/items');
                const allItems = response.data;

                // Filter items to only include those in the "women" category
                const womenItems = allItems.filter(item => item.category.toLowerCase() === 'women');

                setItems(womenItems);
                setAllProduct(allItems); // Store all products in context, if needed
            } catch (error) {
                console.error('Error fetching items:', error);
            }
        };

        fetchItems();
    }, [setAllProduct]);

    const handleAddToCart = (item) => {
        const selectedSize = 'M'; // This can be dynamic based on user selection
        const cartKey = `Rs{item._id}-Rs{selectedSize}`; // Unique key for product based on size

        // Pass the full item details to the cart
        const itemDetails = {
            name: item.name,
            price: item.newPrice,
            size: selectedSize,
            quantity: 1, // Default quantity to 1
        };

        addToCart(cartKey, itemDetails); // Pass the complete item details
        navigate('/cart'); // Navigate to cart page after adding
    };

    return (
        <>
            <Navbar />
            <div className="container mt-5">
                <h1 className="text-center mb-4">Women's Clothes List</h1>
                <div className="row">
                    {items.length === 0 ? (
                        <div className="col-12 text-center">
                            <p>No women's items found.</p>
                        </div>
                    ) : (
                        items.map((item) => (
                            <div className="col-md-4 mb-4" key={item._id}>
                                <div className="card">
                                    <img
                                        src={`/uploads/${item.image}`}
                                        alt={item.name}
                                        className="card-img-top"
                                        style={{ height: '300px', objectFit: 'cover' }}
                                    />
                                    <div className="card-body">
                                        <h5 className="card-title">{item.name}</h5>
                                        <div className="d-flex justify-content-between align-items-center">
                                            <div>
                                                <p className="text-muted"><del>Rs{item.oldPrice}</del></p>
                                                <p className="text-danger">Rs{item.newPrice}</p>
                                            </div>
                                            <div className="text-muted">Available Size: {item.size}</div>
                                        </div>
                                        <button
                                            className="btn btn-danger w-100"
                                            onClick={() => handleAddToCart(item)}
                                        >
                                            Add to Cart
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
            <Footer />
        </>
    );
};

export default Women;
