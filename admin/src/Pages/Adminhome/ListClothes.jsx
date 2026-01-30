import React, { useEffect, useState } from 'react';
import axios from 'axios';
import 'bootstrap/dist/css/bootstrap.min.css';

const ListClothes = () => {
    const [items, setItems] = useState([]);
    const [editingItem, setEditingItem] = useState(null);
    const [formData, setFormData] = useState({
        name: '',
        category: '',
        oldPrice: 0,
        newPrice: 0,
        quantity: 0,
        size: '',
        image: null,
    });

    useEffect(() => {
        fetchItems();
    }, []);

    const fetchItems = async () => {
        try {
            const response = await axios.get('http://localhost:3000/api/v1/items');
            setItems(response.data);
        } catch (error) {
            console.error('Error fetching items:', error);
        }
    };

    const handleChange = (e) => {
        const { name, value, files } = e.target;
        if (name === 'image') {
            setFormData({ ...formData, image: files[0] });
        } else {
            setFormData({ ...formData, [name]: value });
        }
    };

    const handleUpdate = (item) => {
        setEditingItem(item);
        setFormData(item);
    };

    const handleDelete = async (id) => {
        try {
            await axios.delete(`http://localhost:3000/api/v1/items/${id}`);
            fetchItems();
            alert('Item deleted successfully!');
        } catch (error) {
            console.error('Error deleting item:', error);
            alert('Failed to delete item.');
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const data = new FormData();
        data.append('name', formData.name);
        data.append('category', formData.category);
        data.append('oldPrice', formData.oldPrice);
        data.append('newPrice', formData.newPrice);
        data.append('quantity', formData.quantity);
        data.append('size', formData.size);
        if (formData.image) {
            data.append('image', formData.image);
        }

        try {
            if (editingItem) {
                await axios.put(`http://localhost:3000/api/v1/items/${editingItem._id}`, data);
                alert('Item updated successfully!');
            } else {
                await axios.post('http://localhost:3000/api/v1/add', data);
                alert('Item added successfully!');
            }
            setEditingItem(null);
            setFormData({ name: '', category: '', oldPrice: 0, newPrice: 0, quantity: 0, size: '', image: null });
            fetchItems();
        } catch (error) {
            console.error('Error submitting item:', error);
            alert('Failed to submit item.');
        }
    };

    return (
        <div className="container mt-5">
            <h1 className="text-center mb-4">Clothes List</h1>

            {editingItem && (
                <form onSubmit={handleSubmit} className="mb-4">
                    <h3>{editingItem ? 'Update Item' : 'Add Item'}</h3>
                    {/* Form fields for updating/adding items */}
                    <div className="form-group">
                        <label>Name of Cloth:</label>
                        <input
                            type="text"
                            name="name"
                            className="form-control"
                            value={formData.name}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label>Category:</label>
                        <select
                            name="category"
                            className="form-control"
                            value={formData.category}
                            onChange={handleChange}
                            required
                        >
                            <option value="">Select Category</option>
                            <option value="men">Men</option>
                            <option value="women">Women</option>
                            <option value="kids">Kids</option>
                        </select>
                    </div>
                    <div className="form-group">
                        <label>Old Price:</label>
                        <input
                            type="number"
                            name="oldPrice"
                            className="form-control"
                            value={formData.oldPrice}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label>New Price:</label>
                        <input
                            type="number"
                            name="newPrice"
                            className="form-control"
                            value={formData.newPrice}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label>Quantity:</label>
                        <input
                            type="number"
                            name="quantity"
                            className="form-control"
                            value={formData.quantity}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label>Size:</label>
                        <input
                            type="text"
                            name="size"
                            className="form-control"
                            value={formData.size}
                            onChange={handleChange}
                            required
                        />
                    </div>
                    <div className="form-group">
                        <label>Upload Image:</label>
                        <input
                            type="file"
                            name="image"
                            className="form-control-file"
                            onChange={handleChange}
                        />
                    </div>
                    <button type="submit" className="btn btn-primary">
                        {editingItem ? 'Update Item' : 'Add Item'}
                    </button>
                </form>
            )}

            {/* Table to display items */}
            <table className="table table-bordered mt-4">
                <thead className="thead-dark">
                    <tr>
                        <th>Image</th>
                        <th>Name</th>
                        <th>Category</th>
                        <th>Old Price</th>
                        <th>New Price</th>
                        <th>Quantity</th>
                        <th>Size</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    {items.map((item) => (
                        <tr key={item._id}>
                            <td>
                                <img
                                    src={`/uploads/${item.image}`}
                                    alt={item.name}
                                    style={{ width: '80px', height: '80px', objectFit: 'cover' }}
                                />
                            </td>
                            <td>{item.name}</td>
                            <td>{item.category}</td>
                            <td><del>Rs{item.oldPrice}</del></td>
                            <td>Rs{item.newPrice}</td>
                            <td>{item.quantity}</td>
                            <td>{item.size}</td>
                            <td>
                                <button
                                    className="btn btn-warning btn-sm me-2"
                                    onClick={() => handleUpdate(item)}
                                >
                                    Edit
                                </button>
                                <button
                                    className="btn btn-danger btn-sm"
                                    onClick={() => handleDelete(item._id)}
                                >
                                    Delete
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default ListClothes;
