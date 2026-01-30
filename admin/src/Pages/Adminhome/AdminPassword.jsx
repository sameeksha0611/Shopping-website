import React, { useState } from 'react';
import './AdminPassword.css';

const AdminPassword = ({ credentials, setCredentials }) => {
    const [newUsername, setNewUsername] = useState('');
    const [newPassword, setNewPassword] = useState('');

    const handleAddCredential = () => {
        if (newUsername && newPassword) {
            setCredentials([...credentials, { username: newUsername, password: newPassword }]);
            setNewUsername('');
            setNewPassword('');
        }
    };

    const handleDeleteCredential = (index) => {
        const updatedCredentials = credentials.filter((_, i) => i !== index);
        setCredentials(updatedCredentials);
    };

    return (
        <div className="admin-container">
            <div className="admin-card">
                <h2>Admin Password Management</h2>
                <p>Control admin access by adding or removing credentials.</p>
                <div className="admin-input-group">
                    <input
                        type="text"
                        placeholder="Username"
                        className="admin-input"
                        value={newUsername}
                        onChange={(e) => setNewUsername(e.target.value)}
                    />
                    <input
                        type="password"
                        placeholder="Password"
                        className="admin-input"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                    />
                </div>
                <button className="admin-add-btn" onClick={handleAddCredential}>
                    Add Admin
                </button>

                <h4 className="admin-list-title">Existing Admins</h4>
                <ul className="admin-list">
                    {credentials.map((cred, index) => (
                        <li key={index} className="admin-list-item">
                            {cred.username}
                            <button
                                className="admin-delete-btn"
                                onClick={() => handleDeleteCredential(index)}
                            >
                                Delete
                            </button>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

export default AdminPassword;
