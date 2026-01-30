//index.js
const express = require('express');
const RunServer = require('./Database/connection');
const userRoutes = require('./routes/userRoutes');
const addRoutes = require('./routes/addRoutes');
const orderRoutes = require('./routes/orderRoutes');
const nodemailer = require('nodemailer');
const cors = require('cors');
const helmet = require('helmet');
const path = require('path');
require('dotenv').config();
const Order = require('./Model/order'); // Ensure this path is correct



const app = express();
const port = process.env.PORT || 3000;

// Initialize the database connection
RunServer();

// Middleware
app.use(express.json());
app.use(cors());
app.use(helmet());
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// Setup nodemailer transporter
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER, // Your Gmail address
        pass: process.env.EMAIL_PASS    // Your Gmail password or app password
    },
    tls: {
        rejectUnauthorized: false // Allow self-signed certificates (if needed)
    }
});

// Order route that handles email sending
app.post('/api/v1/orders', async (req, res) => {
    const { userDetails, cart, total } = req.body;

    // Create a new order
    const newOrder = new Order({
        userDetails,
        cart,
        total,
    });

    try {
        // Save the order to the database
        await newOrder.save();
        console.log('Order saved successfully.');

        // Email configuration
        const mailOptions = {
            from: process.env.EMAIL_USER,
            to: userDetails.email,
            subject: 'Order Confirmation',
            text: `Thank you for your order!\n\nHere are your order details:\n\n${JSON.stringify(cart, null, 2)}\n\nTotal: $${total.toFixed(2)}`
        };

        // Send order confirmation email
        await transporter.sendMail(mailOptions);
        console.log(`Email successfully sent to ${userDetails.email}`);

        // Respond to the client
        return res.status(200).send({
            message: 'Order placed and email sent successfully!',
            emailSent: true
        });
    } catch (error) {
        console.error(`Error placing order or sending email:`, error);
        return res.status(500).send({
            message: 'Failed to place order or send email.',
            emailSent: false,
            error: error.message
        });
    }
});


// Define API routes
app.use('/api/v1/user', userRoutes);
app.use('/api/v1', addRoutes);
app.use('/api/v1/orders', orderRoutes);

// Start the server
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
