# ✈️ Triply - One-Stop Travel Planning Solution

**Triply** is a comprehensive travel planning application that combines viral social media content (TikTok, Pinterest), real place data (Google Places), and AI-powered itinerary generation to help users discover, plan, and share their travel adventures.

## 🌟 Core Features

### 1. 🎯 Discover Trending Places
- Search for any city and get curated recommendations
- Pull trending content from:
  - **Google Places API** - Real restaurants, hotels, attractions with ratings
  - **Pinterest API** - Viral travel pins and inspiration
  - **TikTok API** - Trending travel videos and viral locations
- See live ratings, reviews, and community feedback
- Browse high-quality images from multiple sources

### 2. 📌 Shared Trip Boards (Pinterest-Inspired)
- Create beautiful trip boards with pins (places you want to visit)
- Invite friends and collaborate in real-time
- Edit together, add/remove pins and notes
- Share boards publicly or keep them private
- Like and comment on shared boards

### 3. 💰 Smart Budget Calculator
- Auto-generate detailed itineraries with:
  - AI-powered activity suggestions (using OpenAI)
  - Realistic time allocations
  - Estimated costs for each activity
  - Smart budget breakdown (accommodation, food, activities, shopping)
- Track expenses in real-time
- Adjust budget and time as needed
- Visual budget analytics and spending breakdown
- Shareable budget summary with collaborators

### 4. ⭐ User Reviews & Community
- Rate and review places you've visited
- Upload photos from your trips
- Read authentic reviews from other travelers
- Mark helpful reviews
- Build your travel profile

---

## 🏗️ Tech Stack

### Backend
- **Runtime:** Node.js + Express
- **Database:** MongoDB
- **Authentication:** JWT
- **External APIs:**
  - Google Places API (real venue data)
  - Pinterest API (trending content)
  - TikTok API (viral videos)
  - OpenAI API (AI itineraries)
  - Cloudinary (image hosting)

### Frontend (Coming Soon)
- **Framework:** Next.js 14 + React
- **Styling:** Tailwind CSS
- **State Management:** React Context/Zustand
- **Real-time:** WebSockets for collaboration

### Infrastructure
- **Database:** MongoDB Atlas (cloud)
- **Hosting:** Vercel (frontend) + Railway/Render (backend)
- **Image CDN:** Cloudinary
- **Payments:** Stripe (optional premium features)

---

## 📁 Project Structure

```
triply/
├── backend/
│   ├── models/              # MongoDB schemas
│   │   ├── User.js
│   │   ├── Recommendation.js
│   │   ├── Trip.js
│   │   ├── Budget.js
│   │   └── Review.js
│   ├── controllers/         # Business logic
│   │   ├── authController.js
│   │   ├── recommendationController.js
│   │   ├── tripController.js
│   │   ├── budgetController.js
│   │   └── reviewController.js
│   ├── routes/              # API endpoints
│   ├── middleware/          # Auth, validation
│   ├── server.js            # Express setup
│   └── package.json
│
├── frontend/                # Next.js React app (scaffolding ready)
│   ├── app/
│   │   ├── page.js         # Home
│   │   ├── explore/        # Discover places
│   │   ├── city/[city]/    # City details
│   │   ├── trips/          # User trips
│   │   ├── budget/         # Budget calculator
│   │   └── auth/           # Login/signup
│   ├── components/          # Reusable components
│   └── package.json
│
├── API_INTEGRATION_GUIDE.md # Detailed API documentation
├── SETUP.md                 # Quick start with API keys
└── package.json            # Root monorepo config
```

---

## 🚀 Quick Start

### 1. Clone & Setup
```bash
cd /Users/akshita/triply

# Install dependencies
npm install
```

### 2. Get API Keys
Follow `SETUP.md` to get:
- ✅ Google Places API (required)
- ✅ OpenAI API (recommended)
- ⭐ Pinterest API (optional)

### 3. Configure Environment
```bash
cd backend
cp .env.example .env
# Edit .env with your API keys
```

### 4. Start Development Servers
```bash
# From root directory
npm run dev

# Backend runs on http://localhost:5000
# Frontend runs on http://localhost:3000
```

---

## 📊 API Endpoints

### Cities
```
GET  /api/cities/search?query=Paris
GET  /api/cities/:cityName/info
```

### Recommendations (with Real Data!)
```
GET  /api/recommendations?city=Paris&category=restaurant
GET  /api/recommendations/trending?city=Paris        # Uses Google + Pinterest + TikTok
GET  /api/recommendations/:id
POST /api/recommendations/search?query=cafe&city=Paris
```

### Authentication
```
POST /api/auth/register
POST /api/auth/login
GET  /api/auth/me
PUT  /api/auth/profile
```

### Trips
```
POST /api/trips                          # Create trip
GET  /api/trips/user/my-trips
GET  /api/trips/:id
POST /api/trips/pin/add                 # Add place to trip
POST /api/trips/share                   # Share with friends
```

### Budget & Itinerary
```
GET    /api/budget/:tripId
POST   /api/budget/:tripId/generate-itinerary   # AI-powered!
PUT    /api/budget/:tripId
POST   /api/budget/:tripId/expense
GET    /api/budget/:tripId/summary
```

### Reviews
```
POST   /api/reviews                      # Add review
GET    /api/reviews/:recommendationId
PUT    /api/reviews/:reviewId
DELETE /api/reviews/:reviewId
```

---

## 🤖 AI Itinerary Generation

The app uses **OpenAI GPT-3.5** to intelligently generate:

```javascript
// Input:
{
  destination: "Paris",
  duration: 5,
  budget: 100,
  interests: ["museums", "food", "nightlife"]
}

// Output:
{
  itinerary: [
    {
      day: 1,
      activities: [
        {
          time: "09:00 AM",
          activity: "Breakfast at Café de Flore",
          location: "Saint-Germain-des-Prés",
          duration: "1 hour",
          estimatedCost: 15
        },
        // ... more activities
      ]
    },
    // ... more days
  ],
  totalCost: 500,
  budgetBreakdown: {
    accommodation: 200,
    food: 150,
    activities: 100,
    shopping: 50
  }
}
```

---

## 📊 Data Sources Explained

### Is Data Publicly Available? ✅ YES

| Source | Type | Public? | Cost |
|--------|------|---------|------|
| **Google Places** | Real venues | ✅ Public API | $0.017/request |
| **Pinterest** | Trending pins | ✅ Public API | Free |
| **TikTok** | Viral videos | ⚠️ Official API (approval needed) | Varies |
| **OpenAI** | AI generation | ✅ Public API | $0.0005 per 1K tokens |

**TL;DR:** We're using official APIs from each platform. All data is legally accessed and within terms of service.

---

## 🔐 Authentication & Authorization

- JWT-based authentication
- Users can only edit their own trips
- Collaborators can edit shared trips
- Public trips visible to all users
- Private trips only for owner & collaborators

---

## 📦 Dependencies

### Backend
```json
{
  "express": "API framework",
  "mongoose": "MongoDB ORM",
  "jsonwebtoken": "JWT auth",
  "axios": "HTTP requests",
  "openai": "AI itineraries",
  "bcryptjs": "Password hashing",
  "cors": "Cross-origin requests"
}
```

---

## 🚢 Deployment

### Backend
```bash
# Deploy to Railway/Render
git push heroku main
```

### Frontend
```bash
# Deploy to Vercel
npm run build
vercel deploy
```

### Database
- Use MongoDB Atlas (cloud)
- No local setup needed for production

---

## 📚 Documentation

- **[SETUP.md](SETUP.md)** - Getting started with API keys
- **[API_INTEGRATION_GUIDE.md](API_INTEGRATION_GUIDE.md)** - Detailed API documentation
- **[API_DOCS.md](API_DOCS.md)** - Complete endpoint reference

---

## 💡 Features Coming Soon

- ✏️ Edit trips collaboratively in real-time
- 🎨 Advanced trip board customization
- 📱 Mobile app (React Native)
- 💳 Payment integration for premium features
- 🗺️ Interactive maps with pins
- 📤 Export itinerary as PDF
- 🤝 Social features (follow users, like trips)

---

## 👥 Contributing

Pull requests welcome! Please follow the existing code structure and add tests for new features.

---

## 📄 License

MIT License - see LICENSE file

---

## 🎯 Questions?

Check the documentation files:
- Getting started: `SETUP.md`
- API details: `API_INTEGRATION_GUIDE.md`
- Endpoint reference: `API_DOCS.md`

Happy traveling! ✈️🌍