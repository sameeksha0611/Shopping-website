import React, { useState } from 'react';
import axios from 'axios';
import './AddClothes.css';

const AddClothes = () => {
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    oldPrice: 0,
    newPrice: 0,
    quantity: 0,
    size: '',
    image: null,
  });

  const { name, category, oldPrice, newPrice, quantity, size, image } = formData;

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === 'image') {
      setFormData({ ...formData, image: files[0] });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleAddItem = async (e) => {
    e.preventDefault();
    const data = new FormData();
    data.append('name', name);
    data.append('category', category);
    data.append('oldPrice', oldPrice);
    data.append('newPrice', newPrice);
    data.append('quantity', quantity);
    data.append('size', size);
    data.append('image', image);

    try {
      const response = await axios.post('http://localhost:3000/api/v1/add', data, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      console.log(response.data);
      alert('Clothes added successfully!');
    } catch (error) {
      console.error('Error adding clothes:', error);
      alert('Failed to add clothes.');
    }
  };

  return (
    <div className="add-clothes-container">
      <h1>Add New Clothes</h1>
      <form onSubmit={handleAddItem}>
        <div className="form-group">
          <label>Name of Cloth:</label>
          <input
            type="text"
            name="name"
            value={name}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label>Category:</label>
          <select
            name="category"
            value={category}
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
            value={oldPrice}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label>New Price:</label>
          <input
            type="number"
            name="newPrice"
            value={newPrice}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label>Quantity:</label>
          <input
            type="number"
            name="quantity"
            value={quantity}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label>Size:</label>
          <input
            type="text"
            name="size"
            value={size}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label>Upload Image:</label>
          <input
            type="file"
            name="image"
            onChange={handleChange}
            required
          />
        </div>
        <button type="submit">Submit</button>
      </form>
    </div>
  );
};

export default AddClothes;
