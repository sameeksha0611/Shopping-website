// const express = require('express');
// const router = express.Router();
// const Clothes = require('../Model/Clothes');
// const multer = require('multer');

// const upload = multer({ dest: './uploads/' });

// router.post('/add-clothes', upload.single('image'), async (req, res) => {
//   try {
//     const clothes = new Clothes({
//       name: req.body.name,
//       category: req.body.category,
//       oldPrice: req.body.oldPrice,
//       newPrice: req.body.newPrice,
//       quantity: req.body.quantity,
//       size: req.body.size,
//       image: req.file.filename
//     });

//     await clothes.save();
//     res.send({ message: 'Clothes added successfully' });
//   } catch (error) {
//     console.error(error);
//     res.status(500).send({ message: 'Error adding clothes' });
//   }
// });

// module.exports = router;





// // In routes/admin.js
// const express = require('express');
// const router = express.Router();

// // Existing admin routes
// const Clothes = require('../Model/Clothes');
// const multer = require('multer');
// const upload = multer({ dest: './uploads/' });

// // Add clothes route
// router.post('/add-clothes', upload.single('image'), async (req, res) => {
//   try {
//     const clothes = new Clothes({
//       name: req.body.name,
//       category: req.body.category,
//       oldPrice: req.body.oldPrice,
//       newPrice: req.body.newPrice,
//       quantity: req.body.quantity,
//       size: req.body.size,
//       image: req.file.filename,
//     });

//     await clothes.save();
//     res.send({ message: 'Clothes added successfully' });
//   } catch (error) {
//     console.error(error);
//     res.status(500).send({ message: 'Error adding clothes' });
//   }
// });

// // Admin login form route
// router.get('/admin-login', (req, res) => {
//   res.send(`
//     <form action="/admin-login" method="POST">
//       <label for="password">Admin Password:</label>
//       <input type="password" id="password" name="password" required>
//       <button type="submit">Login</button>
//     </form>
//   `);
// });

// // Admin login handling
// router.post('/admin-login', (req, res) => {
//   const { password } = req.body;

//   if (password === '234') {
//     // Grant access to admin dashboard or redirect to admin page
//     res.send('Admin login successful');
//   } else {
//     res.status(401).send('Incorrect password');
//   }
// });

// module.exports = router;



const express = require('express');
const router = express.Router();
const session = require('express-session');

// Configure session middleware
router.use(
  session({
    secret: 'your_secret_key', // Use a strong secret in production
    resave: false,
    saveUninitialized: true,
    cookie: { secure: false }, // Set to true in production with HTTPS
  })
);

// Display login form
router.get('/admin-login', (req, res) => {
  res.send(`
    <form action="/admin-login" method="POST">
      <label for="password">Admin Password:</label>
      <input type="password" id="password" name="password" required>
      <button type="submit">Login</button>
    </form>
  `);
});

// Handle login form submission
router.post('/admin-login', (req, res) => {
  const { password } = req.body;

  if (password === '234') {
    req.session.isAdmin = true; // Mark user as logged in
    res.redirect('/admin-dashboard');
  } else {
    res.status(401).send('Incorrect password');
  }
});

// Middleware to check if user is authenticated
function isAuthenticated(req, res, next) {
  if (req.session.isAdmin) {
    next();
  } else {
    res.redirect('/admin-login');
  }
}

// Admin dashboard (protected route)
router.get('/admin-dashboard', isAuthenticated, (req, res) => {
  res.send('Welcome to the Admin Dashboard');
});

// Add clothes route (protected)
router.post('/add-clothes', isAuthenticated, async (req, res) => {
  try {
    const clothes = new Clothes({
      name: req.body.name,
      category: req.body.category,
      oldPrice: req.body.oldPrice,
      newPrice: req.body.newPrice,
      quantity: req.body.quantity,
      size: req.body.size,
      image: req.file ? req.file.filename : '',
    });

    await clothes.save();
    res.send({ message: 'Clothes added successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).send({ message: 'Error adding clothes' });
  }
});

module.exports = router;
