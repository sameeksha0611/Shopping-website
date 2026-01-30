// Controllers/addCtrl.js
const Add = require('../Model/add');

const submitMessage = async (req, res) => {
    const { name, category, oldPrice, newPrice, quantity, size } = req.body;
    const image = req.file ? req.file.filename : null;

    if (!image) {
        return res.status(400).json({ message: 'Item image is required' });
    }

    try {
        const newAdd = new Add({
            name,
            category,
            oldPrice,
            newPrice,
            quantity,
            size,
            image
        });
        await newAdd.save();
        res.status(201).json({ message: 'Item added successfully', data: newAdd });
    } catch (error) {
        console.error('Error saving item:', error);
        res.status(500).json({ message: 'Error adding item', error: error.message });
    }
};


// Fetch all items from the database
const getItems = async (req, res) => {
    try {
        const items = await Add.find(); // Fetch all items from the "Clothes" collection
        res.status(200).json(items); // Respond with the list of items
    } catch (error) {
        console.error('Error fetching items:', error);
        res.status(500).json({ message: 'Error fetching items', error: error.message });
    }
};


const updateItem = async (req, res) => {
    const { id } = req.params;
    const updatedData = req.body;

    if (req.file) {
        updatedData.image = req.file.filename; // Use the new image filename if provided
    }

    try {
        const updatedItem = await Add.findByIdAndUpdate(id, updatedData, { new: true });
        res.status(200).json({ message: 'Item updated successfully', data: updatedItem });
    } catch (error) {
        console.error('Error updating item:', error);
        res.status(500).json({ message: 'Error updating item', error: error.message });
    }
};

// Delete item
const deleteItem = async (req, res) => {
    const { id } = req.params;

    try {
        await Add.findByIdAndDelete(id);
        res.status(200).json({ message: 'Item deleted successfully' });
    } catch (error) {
        console.error('Error deleting item:', error);
        res.status(500).json({ message: 'Error deleting item', error: error.message });
    }
};

module.exports = { submitMessage, getItems, updateItem, deleteItem };



