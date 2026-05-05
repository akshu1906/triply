const mongoose = require('mongoose');

const citySchema = new mongoose.Schema({
  name: { type: String, required: true },
  country: { type: String, default: '' },
  image: { type: String, default: null },
  description: { type: String, default: '' },
  trendingScore: { type: Number, default: 0 },
  tags: [{ type: String }], // e.g., ["adventure", "food", "nightlife", "budget-friendly"]
  coordinates: {
    lat: { type: Number },
    lng: { type: Number },
  },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

citySchema.pre('save', function (next) {
  this.updatedAt = Date.now();
  next();
});

module.exports = mongoose.model('City', citySchema);
