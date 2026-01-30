// ClothesManager.jsx
import React, { useState } from 'react';
import { Link } from 'react-router-dom'; // Import Link for routing
import AddClothes from './AddClothes'; // Import AddClothes component
import admin from '../../assets/admin.jpg'; // Import Admin Logo image
import ListClothes from './ListClothes'; // Import ListClothes component
import UserDetails from './Userdetails'; // Ensure the filename matches exactly, case-sensitive
import 'bootstrap/dist/css/bootstrap.min.css';
// import './ClothesManager.css'; // Optional: import your own CSS file for custom styles

const ClothesManager = () => {
    const [activeView, setActiveView] = useState('list'); // State to toggle between views

    const handleViewChange = (view) => {
        setActiveView(view); // Change active view
    };

    return (
        <div className="container mt-5">
            {/* Logo Section */}
            <div className="text-center mb-4">
                <Link to="/adminpassword"> {/* Link to AdminPassword component */}
                    <img
                        src={admin} // Path to your logo image
                        alt="Admin Logo"
                        className="admin-logo" // You can add styles to this class in CSS
                        style={{ width: '100px', height: 'auto' }} // Adjust size as needed
                    />
                </Link>
            </div>

            <h1 className="text-center mb-4">Clothes Management</h1>

            <div className="d-flex justify-content-center mb-4">
                <button
                    className={`btn btn-Rs{activeView === 'add' ? 'primary' : 'outline-primary'} mr-2`}
                    onClick={() => handleViewChange('add')}
                >
                    Add New Clothes
                </button>
                <button
                    className={`btn btn-Rs{activeView === 'list' ? 'primary' : 'outline-primary'} mr-2`}
                    onClick={() => handleViewChange('list')}
                >
                    View Clothes List
                </button>
                <button
                    className={`btn btn-Rs{activeView === 'details' ? 'primary' : 'outline-primary'}`}
                    onClick={() => handleViewChange('details')}
                >
                    View User Details
                </button>
            </div>

            {activeView === 'add' && <AddClothes />} {/* Show AddClothes component when activeView is 'add' */}
            {activeView === 'list' && <ListClothes />} {/* Show ListClothes component when activeView is 'list' */}
            {activeView === 'details' && <UserDetails />} {/* Show UserDetails component when activeView is 'details' */}
        </div>
    );
};

export default ClothesManager;
