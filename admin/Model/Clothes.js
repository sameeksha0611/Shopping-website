const mongoose = require('mongoose');

const clothesSchema = new mongoose.Schema({
  name: String,
  category: String,
  oldPrice: Number,
  newPrice: Number,
  quantity: Number,
  size: String,
  image: String
});

const Clothes = mongoose.model('Clothes', clothesSchema);

module.exports = Clothes;


