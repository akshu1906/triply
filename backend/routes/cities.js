const express = require('express');
const router = express.Router();
const City = require('../models/City');
const { generateTags } = require('../services/tagService');

// Seed 50+ Gen Z travel cities
router.post('/seed', async (req, res) => {
  try {
    const cities = [
      { name: 'Paris', country: 'France', description: 'City of Light', trendingScore: 98, tags: ['culture', 'romantic', 'history', 'museums'] },
      { name: 'Tokyo', country: 'Japan', description: 'Vibrant metropolis', trendingScore: 95, tags: ['food', 'culture', 'urban', 'shopping'] },
      { name: 'New York', country: 'USA', description: 'The Big Apple', trendingScore: 92, tags: ['nightlife', 'urban', 'shopping', 'culture'] },
      { name: 'Barcelona', country: 'Spain', description: 'Catalan coast', trendingScore: 90, tags: ['beach', 'culture', 'party', 'food'] },
      { name: 'London', country: 'UK', description: 'Historic capital', trendingScore: 89, tags: ['history', 'culture', 'museums', 'nightlife'] },
      { name: 'Dubai', country: 'UAE', description: 'Desert luxury', trendingScore: 88, tags: ['luxury', 'shopping', 'beach', 'nightlife'] },
      { name: 'Amsterdam', country: 'Netherlands', description: 'Canal city vibes', trendingScore: 87, tags: ['culture', 'romantic', 'cycling', 'nightlife'] },
      { name: 'Seoul', country: 'South Korea', description: 'K-pop capital', trendingScore: 94, tags: ['food', 'shopping', 'culture', 'nightlife'] },
      { name: 'Bangkok', country: 'Thailand', description: 'Street food paradise', trendingScore: 86, tags: ['food', 'adventure', 'nightlife', 'culture'] },
      { name: 'Bali', country: 'Indonesia', description: 'Tropical paradise', trendingScore: 85, tags: ['beach', 'relaxation', 'spiritual', 'nature'] },
      { name: 'Mexico City', country: 'Mexico', description: 'Art & culture hub', trendingScore: 84, tags: ['culture', 'food', 'art', 'museums'] },
      { name: 'Lisbon', country: 'Portugal', description: 'Coastal charm', trendingScore: 83, tags: ['beach', 'romantic', 'culture', 'food'] },
      { name: 'Berlin', country: 'Germany', description: 'Nightlife central', trendingScore: 82, tags: ['nightlife', 'culture', 'history', 'art'] },
      { name: 'Miami', country: 'USA', description: 'Beach party scene', trendingScore: 81, tags: ['beach', 'nightlife', 'party', 'luxury'] },
      { name: 'Ibiza', country: 'Spain', description: 'Club capital', trendingScore: 80, tags: ['beach', 'nightlife', 'party', 'relax'] },
      { name: 'Marrakech', country: 'Morocco', description: 'Desert adventure', trendingScore: 79, tags: ['adventure', 'culture', 'history', 'photography'] },
      { name: 'Phuket', country: 'Thailand', description: 'Beach resort hub', trendingScore: 78, tags: ['beach', 'relaxation', 'adventure', 'party'] },
      { name: 'Singapore', country: 'Singapore', description: 'Modern metropolis', trendingScore: 77, tags: ['urban', 'food', 'shopping', 'culture'] },
      { name: 'Hong Kong', country: 'China', description: 'Skyscraper city', trendingScore: 76, tags: ['urban', 'shopping', 'food', 'nightlife'] },
      { name: 'Istanbul', country: 'Turkey', description: 'East meets West', trendingScore: 75, tags: ['culture', 'history', 'food', 'photography'] },
      { name: 'Rome', country: 'Italy', description: 'Ancient history', trendingScore: 91, tags: ['history', 'culture', 'romantic', 'museums'] },
      { name: 'Venice', country: 'Italy', description: 'Canal romance', trendingScore: 88, tags: ['romantic', 'culture', 'history', 'photography'] },
      { name: 'Florence', country: 'Italy', description: 'Art Renaissance', trendingScore: 87, tags: ['art', 'culture', 'history', 'museums'] },
      { name: 'Milan', country: 'Italy', description: 'Fashion capital', trendingScore: 85, tags: ['shopping', 'fashion', 'culture', 'nightlife'] },
      { name: 'Madrid', country: 'Spain', description: 'Vibrant nightlife', trendingScore: 84, tags: ['nightlife', 'culture', 'food', 'party'] },
      { name: 'Vienna', country: 'Austria', description: 'Classical elegance', trendingScore: 83, tags: ['culture', 'history', 'romantic', 'museums'] },
      { name: 'Prague', country: 'Czech Republic', description: 'Fairytale city', trendingScore: 82, tags: ['romantic', 'history', 'culture', 'nightlife'] },
      { name: 'Budapest', country: 'Hungary', description: 'Thermal baths', trendingScore: 81, tags: ['relaxation', 'history', 'culture', 'thermal'] },
      { name: 'Athens', country: 'Greece', description: 'Ancient ruins', trendingScore: 80, tags: ['history', 'culture', 'photography', 'food'] },
      { name: 'Mykonos', country: 'Greece', description: 'Island party', trendingScore: 79, tags: ['beach', 'party', 'nightlife', 'luxury'] },
      { name: 'Santorini', country: 'Greece', description: 'Sunset views', trendingScore: 91, tags: ['romantic', 'beach', 'photography', 'relaxation'] },
      { name: 'Los Angeles', country: 'USA', description: 'Sunshine & stars', trendingScore: 79, tags: ['beach', 'shopping', 'nightlife', 'urban'] },
      { name: 'San Francisco', country: 'USA', description: 'Tech hub', trendingScore: 78, tags: ['urban', 'culture', 'food', 'tech'] },
      { name: 'Las Vegas', country: 'USA', description: 'Entertainment city', trendingScore: 77, tags: ['party', 'nightlife', 'luxury', 'entertainment'] },
      { name: 'New Orleans', country: 'USA', description: 'Jazz & culture', trendingScore: 76, tags: ['culture', 'food', 'nightlife', 'music'] },
      { name: 'Rio de Janeiro', country: 'Brazil', description: 'Beach carnival', trendingScore: 78, tags: ['beach', 'party', 'adventure', 'culture'] },
      { name: 'Buenos Aires', country: 'Argentina', description: 'Paris of South America', trendingScore: 77, tags: ['culture', 'food', 'nightlife', 'romantic'] },
      { name: 'Lima', country: 'Peru', description: 'Food capital', trendingScore: 76, tags: ['food', 'culture', 'adventure', 'museums'] },
      { name: 'Cancun', country: 'Mexico', description: 'Caribbean beach', trendingScore: 75, tags: ['beach', 'party', 'luxury', 'adventure'] },
      { name: 'Playa del Carmen', country: 'Mexico', description: 'Beach resort', trendingScore: 74, tags: ['beach', 'relaxation', 'party', 'water-sports'] },
      { name: 'Tulum', country: 'Mexico', description: 'Bohemian beach', trendingScore: 73, tags: ['beach', 'culture', 'photography', 'relaxation'] },
      { name: 'Cape Town', country: 'South Africa', description: 'Mountain & beach', trendingScore: 76, tags: ['adventure', 'nature', 'photography', 'beach'] },
      { name: 'Johannesburg', country: 'South Africa', description: 'Urban energy', trendingScore: 72, tags: ['urban', 'culture', 'adventure', 'nightlife'] },
      { name: 'Abu Dhabi', country: 'UAE', description: 'Modern architecture', trendingScore: 74, tags: ['luxury', 'culture', 'architecture', 'shopping'] },
      { name: 'Maldives', country: 'Maldives', description: 'Overwater bungalows', trendingScore: 86, tags: ['beach', 'luxury', 'relaxation', 'romantic'] },
      { name: 'Boracay', country: 'Philippines', description: 'White sand beach', trendingScore: 75, tags: ['beach', 'party', 'water-sports', 'relaxation'] },
      { name: 'Cebu', country: 'Philippines', description: 'Diving paradise', trendingScore: 73, tags: ['adventure', 'water-sports', 'beach', 'nature'] },
      { name: 'Kuala Lumpur', country: 'Malaysia', description: 'Urban jungle', trendingScore: 72, tags: ['urban', 'culture', 'food', 'shopping'] },
    ];

    for (const c of cities) {
      await City.updateOne({ name: c.name }, { $set: c }, { upsert: true });
    }

    const all = await City.find().sort({ trendingScore: -1 });
    res.json({ success: true, seeded: all.length, cities: all });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Generate tags for all cities (AI-powered)
router.post('/generate-tags', async (req, res) => {
  try {
    const cities = await City.find();
    let updated = 0;

    for (const city of cities) {
      if (!city.tags || city.tags.length === 0) {
        const tags = await generateTags(city.name, city.country, city.description);
        city.tags = tags;
        await city.save();
        updated++;
      }
    }

    const all = await City.find().sort({ trendingScore: -1 });
    res.json({ success: true, updated, total: all.length, cities: all });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Search cities
router.get('/search', async (req, res) => {
  try {
    const { q } = req.query;

    if (!q || q.trim() === '') {
      // No query: return top 50 by trending
      const cities = await City.find().sort({ trendingScore: -1 }).limit(50);
      return res.json(cities);
    }

    // Search by name or country
    const query = q.trim();
    const results = await City.find({
      $or: [
        { name: { $regex: query, $options: 'i' } },
        { country: { $regex: query, $options: 'i' } },
        { description: { $regex: query, $options: 'i' } },
      ],
    }).limit(50);

    res.json(results);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
