//orderCtrl.js
const Order = require('../Model/order'); // Ensure the path to your Order model is correct

// Place an order
const placeOrder = async (req, res) => {
    const { userDetails, cart, total } = req.body;

    if (!userDetails || !cart || total == null) {
        return res.status(400).json({ message: 'User details, cart, and total are required.' });
    }

    try {
        const newOrder = new Order({ userDetails, cart, total });
        await newOrder.save();
        res.status(201).json({ message: 'Order placed successfully', data: newOrder });
    } catch (error) {
        console.error('Error placing order:', error);
        res.status(500).json({ message: 'Error placing order', error: error.message });
    }
};




// Controller function to fetch all orders with user details and cart details
const getAllOrdersWithUserDetails = async (req, res) => {
    try {
        // Fetch all orders and include user details and cart details
        const orders = await Order.find()
            .populate('userDetails') // Assuming userDetails is a reference to the User model
            .exec();

        // Format the orders to include cart details
        const formattedOrders = orders.map(order => ({
            _id: order._id,
            userDetails: order.userDetails,
            cart: order.cart, // Make sure cart is populated correctly
            total: order.total,
            createdAt: order.createdAt,
            updatedAt: order.updatedAt,
        }));

        res.status(200).json(formattedOrders); // Return all orders with populated user details and cart
    } catch (error) {
        console.error('Error fetching orders with user details:', error);
        res.status(500).json({ message: 'Error fetching data', error: error.message });
    }
};


module.exports = { placeOrder, getAllOrdersWithUserDetails };
