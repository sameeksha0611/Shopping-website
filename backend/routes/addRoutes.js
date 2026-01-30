// addRoutes.jsx
const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { submitMessage, getItems, updateItem, deleteItem } = require('../Controllers/addCtrl');

const router = express.Router();

// Multer configuration for initial image upload to frontend/public/uploads
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        // Primary destination for uploaded images
        cb(null, path.resolve(__dirname, '../../frontend/public/uploads'));
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + '-' + file.originalname); // Unique filename
    }
});

const upload = multer({ storage });

// Function to copy file to admin/public/uploads after initial upload
const copyFileToAdminUploads = (filename) => {
    const frontendPath = path.resolve(__dirname, '../../frontend/public/uploads', filename);
    const adminPath = path.resolve(__dirname, '../../admin/public/uploads', filename);

    fs.copyFile(frontendPath, adminPath, (err) => {
        if (err) {
            console.error('Error copying file to admin uploads:', err);
        } else {
            console.log('File successfully copied to admin uploads');
        }
    });
};

// Route to add new item with image upload
router.post('/add', upload.single('image'), (req, res, next) => {
    if (req.file) {
        copyFileToAdminUploads(req.file.filename); // Copy file to admin uploads
    }
    next();
}, submitMessage);

// Route to get all items
router.get('/items', getItems);

// Route to update an item
router.put('/items/:id', upload.single('image'), (req, res, next) => {
    if (req.file) {
        copyFileToAdminUploads(req.file.filename); // Copy file to admin uploads if updated
    }
    next();
}, updateItem);

// Route to delete an item
router.delete('/items/:id', deleteItem);

module.exports = router;
