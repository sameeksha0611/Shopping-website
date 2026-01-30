// routes/orderRoutes.js
const express = require('express');
const { placeOrder, getAllOrdersWithUserDetails } = require('../Controllers/orderCtrl');

const router = express.Router();

router.post('/', placeOrder);
router.get('/all', getAllOrdersWithUserDetails); // New route to get all users and their orders

module.exports = router;
