const express = require('express');
const app = express();
const mongoose = require('mongoose');
const multer =require('multer');
const cors = require('cors');
const adminRoute = require('./Route/admin');

//connect to mongodb
mongoose.connect('mongodb://localhost/clothes-db', { useNewUrlParser: true, useUnifiedTopology: true });

//middleware
app.use(express.json());
app.use(cors());
const upload=multer({dest:'./uploads/'});

//routes
const adminRoute=require('./routes/admin');

app.use('/api/admin', adminRoute);

//start server
const port=3000;
app.listen(port,()=>{
  console.log(`server started on port ${port}`);
});


