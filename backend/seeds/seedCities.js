const mongoose = require('mongoose');
const City = require('../models/City');
const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '../../.env') });

const MONGO = process.env.MONGODB_URI || 'mongodb://localhost:27017/triply';

async function run() {
  await mongoose.connect(MONGO, { useNewUrlParser: true, useUnifiedTopology: true });

  const sample = [
    { name: 'Paris', country: 'France', image: 'https://via.placeholder.com/600', description: 'City of Light', trendingScore: 98 },
    { name: 'Tokyo', country: 'Japan', image: 'https://via.placeholder.com/600', description: 'Vibrant metropolis', trendingScore: 95 },
    { name: 'New York', country: 'USA', image: 'https://via.placeholder.com/600', description: 'The Big Apple', trendingScore: 92 },
    { name: 'Barcelona', country: 'Spain', image: 'https://via.placeholder.com/600', description: 'Catalan coast city', trendingScore: 90 },
    { name: 'London', country: 'UK', image: 'https://via.placeholder.com/600', description: 'Historic capital', trendingScore: 89 },
    { name: 'Dubai', country: 'UAE', image: 'https://via.placeholder.com/600', description: 'Desert luxury', trendingScore: 88 },
  ];

  for (const c of sample) {
    await City.updateOne({ name: c.name }, { $set: c }, { upsert: true });
  }

  const all = await City.find().sort({ trendingScore: -1 });
  console.log('Seeded cities:', all.map((c) => c.name));
  await mongoose.disconnect();
}

run().catch((err) => {
  console.error(err);
  process.exit(1);
});
