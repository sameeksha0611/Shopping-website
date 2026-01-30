// add.jsx
const mongoose = require('mongoose');

const clothesSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
    },
    category: {
        type: String,
        required: true,
    },
    oldPrice: {
        type: Number,
        required: true,
    },
    newPrice: {
        type: Number,
        required: true,
    },
    quantity: {
        type: Number,
        required: true,
    },
    size: {
        type: String,
        required: true,
    },
    image: {
        type: String, // Storing the filename of the uploaded image
        required: true,
    },
});

module.exports = mongoose.model('Clothes', clothesSchema);
