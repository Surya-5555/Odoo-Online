require('dotenv').config();
const mongoose = require('mongoose');
const config = require('../src/config/env');

const User = require('../src/models/User');
const City = require('../src/models/City');
const Activity = require('../src/models/Activity');
const Trip = require('../src/models/Trip');

const citiesData = [
  {
    name: 'Paris',
    country: 'France',
    countryCode: 'FR',
    description: 'The City of Light, known for art, fashion, and the Eiffel Tower',
    image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800',
    costIndex: 75,
    popularity: 150,
    coordinates: { lat: 48.8566, lng: 2.3522 },
    timezone: 'Europe/Paris'
  },
  {
    name: 'Tokyo',
    country: 'Japan',
    countryCode: 'JP',
    description: 'Modern metropolis with ancient traditions and amazing cuisine',
    image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800',
    costIndex: 85,
    popularity: 140,
    coordinates: { lat: 35.6762, lng: 139.6503 },
    timezone: 'Asia/Tokyo'
  },
  {
    name: 'New York',
    country: 'United States',
    countryCode: 'US',
    description: 'The city that never sleeps, home to Broadway and Central Park',
    image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800',
    costIndex: 90,
    popularity: 160,
    coordinates: { lat: 40.7128, lng: -74.0060 },
    timezone: 'America/New_York'
  },
  {
    name: 'Bali',
    country: 'Indonesia',
    countryCode: 'ID',
    description: 'Tropical paradise with stunning beaches and rich culture',
    image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800',
    costIndex: 35,
    popularity: 120,
    coordinates: { lat: -8.3405, lng: 115.0920 },
    timezone: 'Asia/Makassar'
  },
  {
    name: 'Barcelona',
    country: 'Spain',
    countryCode: 'ES',
    description: 'Vibrant city with stunning architecture and beautiful beaches',
    image: 'https://images.unsplash.com/photo-1539037116277-4db20889f2d4?w=800',
    costIndex: 60,
    popularity: 130,
    coordinates: { lat: 41.3851, lng: 2.1734 },
    timezone: 'Europe/Madrid'
  },
  {
    name: 'Dubai',
    country: 'United Arab Emirates',
    countryCode: 'AE',
    description: 'Ultra-modern city with luxury shopping and stunning architecture',
    image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800',
    costIndex: 80,
    popularity: 110,
    coordinates: { lat: 25.2048, lng: 55.2708 },
    timezone: 'Asia/Dubai'
  },
  {
    name: 'Santorini',
    country: 'Greece',
    countryCode: 'GR',
    description: 'Stunning island with white-washed buildings and sunsets',
    image: 'https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=800',
    costIndex: 70,
    popularity: 100,
    coordinates: { lat: 36.3932, lng: 25.4615 },
    timezone: 'Europe/Athens'
  },
  {
    name: 'Sydney',
    country: 'Australia',
    countryCode: 'AU',
    description: 'Iconic harbor city with Opera House and beautiful beaches',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800',
    costIndex: 75,
    popularity: 95,
    coordinates: { lat: -33.8688, lng: 151.2093 },
    timezone: 'Australia/Sydney'
  },
  {
    name: 'London',
    country: 'United Kingdom',
    countryCode: 'GB',
    description: 'Historic capital with royal palaces and world-class museums',
    image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=800',
    costIndex: 85,
    popularity: 145,
    coordinates: { lat: 51.5074, lng: -0.1278 },
    timezone: 'Europe/London'
  },
  {
    name: 'Thailand',
    country: 'Thailand',
    countryCode: 'TH',
    description: 'Land of smiles with beautiful temples and delicious food',
    image: 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=800',
    costIndex: 40,
    popularity: 125,
    coordinates: { lat: 13.7563, lng: 100.5018 },
    timezone: 'Asia/Bangkok'
  },
  {
    name: 'Rome',
    country: 'Italy',
    countryCode: 'IT',
    description: 'Eternal city with ancient ruins and incredible cuisine',
    image: 'https://images.unsplash.com/photo-1529260830199-42c24126f198?w=800',
    costIndex: 65,
    popularity: 135,
    coordinates: { lat: 41.9028, lng: 12.4964 },
    timezone: 'Europe/Rome'
  },
  {
    name: 'Istanbul',
    country: 'Turkey',
    countryCode: 'TR',
    description: 'Bridge between Europe and Asia with rich history',
    image: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=800',
    costIndex: 45,
    popularity: 105,
    coordinates: { lat: 41.0082, lng: 28.9784 },
    timezone: 'Europe/Istanbul'
  }
];

const activitiesData = [
  // Paris Activities
  { name: 'Eiffel Tower Visit', city: 'Paris', country: 'France', type: 'sightseeing', description: 'Visit the iconic Eiffel Tower and enjoy panoramic views', cost: 25, duration: 2, rating: 4.8, image: 'https://images.unsplash.com/photo-1511739001486-6bfe10ce785f?w=800' },
  { name: 'Louvre Museum Tour', city: 'Paris', country: 'France', type: 'culture', description: 'Explore the world\'s largest art museum', cost: 17, duration: 4, rating: 4.7, image: 'https://images.unsplash.com/photo-1594663653925-36521c14e45a?w=800' },
  { name: 'Seine River Cruise', city: 'Paris', country: 'France', type: 'sightseeing', description: 'Scenic boat cruise along the Seine River', cost: 15, duration: 1, rating: 4.6, image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800' },
  { name: 'French Cooking Class', city: 'Paris', country: 'France', type: 'food', description: 'Learn to cook classic French dishes', cost: 85, duration: 3, rating: 4.9, image: 'https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800' },
  { name: 'Notre-Dame Cathedral', city: 'Paris', country: 'France', type: 'culture', description: 'Visit the famous Gothic cathedral', cost: 0, duration: 1, rating: 4.8, image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800' },

  // Tokyo Activities
  { name: 'Shibuya Crossing', city: 'Tokyo', country: 'Japan', type: 'sightseeing', description: 'Experience the world\'s busiest pedestrian crossing', cost: 0, duration: 0.5, rating: 4.5, image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800' },
  { name: 'Sushi Making Class', city: 'Tokyo', country: 'Japan', type: 'food', description: 'Learn authentic sushi making techniques', cost: 95, duration: 2, rating: 4.9, image: 'https://images.unsplash.com/photo-1579584425555-c3ce17fd4351?w=800' },
  { name: 'Tokyo Skytree', city: 'Tokyo', country: 'Japan', type: 'sightseeing', description: 'Visit Japan\'s tallest structure for city views', cost: 18, duration: 2, rating: 4.6, image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800' },
  { name: 'Senso-ji Temple', city: 'Tokyo', country: 'Japan', type: 'culture', description: 'Tokyo\'s oldest temple in Asakusa', cost: 0, duration: 1, rating: 4.7, image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800' },
  { name: 'Robot Restaurant Show', city: 'Tokyo', country: 'Japan', type: 'nightlife', description: 'Spectacular robot and light show', cost: 65, duration: 1.5, rating: 4.4, image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?w=800' },

  // New York Activities
  { name: 'Statue of Liberty Tour', city: 'New York', country: 'United States', type: 'sightseeing', description: 'Visit the iconic Statue of Liberty', cost: 24, duration: 3, rating: 4.7, image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800' },
  { name: 'Broadway Show', city: 'New York', country: 'United States', type: 'culture', description: 'Watch a world-class Broadway performance', cost: 120, duration: 2.5, rating: 4.9, image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800' },
  { name: 'Central Park Bike Tour', city: 'New York', country: 'United States', type: 'nature', description: 'Explore Central Park on two wheels', cost: 35, duration: 2, rating: 4.6, image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800' },
  { name: 'Empire State Building', city: 'New York', country: 'United States', type: 'sightseeing', description: 'Visit the famous Art Deco skyscraper', cost: 38, duration: 2, rating: 4.5, image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800' },
  { name: 'Food Tour of Brooklyn', city: 'New York', country: 'United States', type: 'food', description: 'Taste authentic NYC street food', cost: 75, duration: 3, rating: 4.8, image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?w=800' },

  // Bali Activities
  { name: 'Ubud Monkey Forest', city: 'Bali', country: 'Indonesia', type: 'nature', description: 'Walk through sacred monkey forest', cost: 5, duration: 2, rating: 4.5, image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800' },
  { name: 'Waterfall Hiking', city: 'Bali', country: 'Indonesia', type: 'adventure', description: 'Hike to beautiful hidden waterfalls', cost: 30, duration: 4, rating: 4.8, image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800' },
  { name: 'Sunset Beach Dinner', city: 'Bali', country: 'Indonesia', type: 'food', description: 'Romantic dinner on the beach at sunset', cost: 55, duration: 2, rating: 4.9, image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800' },
  { name: 'Traditional Balinese Spa', city: 'Bali', country: 'Indonesia', type: 'culture', description: 'Relaxing traditional spa treatment', cost: 40, duration: 2, rating: 4.7, image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800' },
  { name: 'Rice Terrace Tour', city: 'Bali', country: 'Indonesia', type: 'sightseeing', description: 'Visit stunning terraced rice fields', cost: 25, duration: 3, rating: 4.6, image: 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=800' },

  // Barcelona Activities
  { name: 'Sagrada Familia', city: 'Barcelona', country: 'Spain', type: 'culture', description: 'Visit Gaudi\'s unfinished masterpiece', cost: 26, duration: 2, rating: 4.8, image: 'https://images.unsplash.com/photo-1539037116277-4db20889f2d4?w=800' },
  { name: 'Park Güell', city: 'Barcelona', country: 'Spain', type: 'sightseeing', description: 'Explore Gaudi\'s colorful park', cost: 10, duration: 2, rating: 4.7, image: 'https://images.unsplash.com/photo-1539037116277-4db20889f2d4?w=800' },
  { name: 'Tapas Food Tour', city: 'Barcelona', country: 'Spain', type: 'food', description: 'Taste authentic Spanish tapas', cost: 60, duration: 3, rating: 4.9, image: 'https://images.unsplash.com/photo-1539037116277-4db20889f2d4?w=800' },
  { name: 'Flamenco Show', city: 'Barcelona', country: 'Spain', type: 'culture', description: 'Watch passionate flamenco dancing', cost: 45, duration: 1.5, rating: 4.6, image: 'https://images.unsplash.com/photo-1539037116277-4db20889f2d4?w=800' },
  { name: 'Beach Day', city: 'Barcelona', country: 'Spain', type: 'nature', description: 'Relax on beautiful Barcelona beaches', cost: 0, duration: 4, rating: 4.5, image: 'https://images.unsplash.com/photo-1539037116277-4db20889f2d4?w=800' },

  // Dubai Activities
  { name: 'Burj Khalifa Visit', city: 'Dubai', country: 'United Arab Emirates', type: 'sightseeing', description: 'Visit the world\'s tallest building', cost: 35, duration: 2, rating: 4.7, image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800' },
  { name: 'Desert Safari', city: 'Dubai', country: 'United Arab Emirates', type: 'adventure', description: 'Dune bashing and camel rides', cost: 80, duration: 6, rating: 4.8, image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800' },
  { name: 'Gold Souk Shopping', city: 'Dubai', country: 'United Arab Emirates', type: 'shopping', description: 'Explore the famous gold market', cost: 0, duration: 2, rating: 4.4, image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800' },
  { name: 'Palm Jumeirah Tour', city: 'Dubai', country: 'United Arab Emirates', type: 'sightseeing', description: 'See the iconic man-made island', cost: 50, duration: 3, rating: 4.6, image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800' },
  { name: 'Dubai Marina Cruise', city: 'Dubai', country: 'United Arab Emirates', type: 'sightseeing', description: 'Evening cruise with dinner', cost: 90, duration: 3, rating: 4.7, image: 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=800' },

  // Santorini Activities
  { name: 'Oia Sunset Viewing', city: 'Santorini', country: 'Greece', type: 'sightseeing', description: 'Watch the famous sunset in Oia', cost: 0, duration: 1, rating: 4.9, image: 'https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=800' },
  { name: 'Wine Tasting Tour', city: 'Santorini', country: 'Greece', type: 'food', description: 'Taste local volcanic wines', cost: 45, duration: 2, rating: 4.7, image: 'https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=800' },
  { name: 'Volcano Hiking', city: 'Santorini', country: 'Greece', type: 'adventure', description: 'Hike to the active volcano', cost: 30, duration: 4, rating: 4.6, image: 'https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=800' },
  { name: 'Beach Hopping', city: 'Santorini', country: 'Greece', type: 'nature', description: 'Visit unique colored sand beaches', cost: 20, duration: 4, rating: 4.5, image: 'https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=800' },
  { name: 'Traditional Greek Cooking', city: 'Santorini', country: 'Greece', type: 'food', description: 'Learn to cook Greek specialties', cost: 70, duration: 3, rating: 4.8, image: 'https://images.unsplash.com/photo-1613395877344-13d4a8e0d49e?w=800' },

  // Sydney Activities
  { name: 'Sydney Opera House Tour', city: 'Sydney', country: 'Australia', type: 'culture', description: 'Guided tour of the iconic opera house', cost: 43, duration: 1, rating: 4.8, image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800' },
  { name: 'Harbor Bridge Climb', city: 'Sydney', country: 'Australia', type: 'adventure', description: 'Climb the famous harbor bridge', cost: 268, duration: 3, rating: 4.9, image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800' },
  { name: 'Bondi Beach', city: 'Sydney', country: 'Australia', type: 'nature', description: 'Relax at famous Bondi Beach', cost: 0, duration: 4, rating: 4.7, image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800' },
  { name: 'Blue Mountains Day Trip', city: 'Sydney', country: 'Australia', type: 'nature', description: 'Explore the stunning Blue Mountains', cost: 120, duration: 10, rating: 4.8, image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800' },
  { name: 'Taronga Zoo', city: 'Sydney', country: 'Australia', type: 'sightseeing', description: 'Visit Australia\'s famous zoo', cost: 46, duration: 4, rating: 4.6, image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800' },

  // London Activities
  { name: 'Big Ben & Parliament', city: 'London', country: 'United Kingdom', type: 'sightseeing', description: 'See the iconic clock tower', cost: 0, duration: 1, rating: 4.6, image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=800' },
  { name: 'British Museum', city: 'London', country: 'United Kingdom', type: 'culture', description: 'Explore world history and artifacts', cost: 0, duration: 3, rating: 4.8, image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=800' },
  { name: 'West End Show', city: 'London', country: 'United Kingdom', type: 'culture', description: 'Watch a musical in the West End', cost: 75, duration: 2.5, rating: 4.9, image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=800' },
  { name: 'Tower Bridge', city: 'London', country: 'United Kingdom', type: 'sightseeing', description: 'Walk across the famous bridge', cost: 12, duration: 1, rating: 4.7, image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=800' },
  { name: 'Afternoon Tea', city: 'London', country: 'United Kingdom', type: 'food', description: 'Traditional British afternoon tea', cost: 45, duration: 2, rating: 4.7, image: 'https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=800' },

  // Thailand Activities
  { name: 'Temple Tour', city: 'Thailand', country: 'Thailand', type: 'culture', description: 'Visit beautiful Buddhist temples', cost: 20, duration: 4, rating: 4.7, image: 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=800' },
  { name: 'Thai Cooking Class', city: 'Thailand', country: 'Thailand', type: 'food', description: 'Learn authentic Thai cooking', cost: 35, duration: 3, rating: 4.8, image: 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=800' },
  { name: 'Floating Market', city: 'Thailand', country: 'Thailand', type: 'shopping', description: 'Shop at traditional floating markets', cost: 15, duration: 3, rating: 4.6, image: 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=800' },
  { name: 'Elephant Sanctuary', city: 'Thailand', country: 'Thailand', type: 'nature', description: 'Visit ethical elephant sanctuary', cost: 55, duration: 4, rating: 4.9, image: 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=800' },
  { name: 'Night Market Food Tour', city: 'Thailand', country: 'Thailand', type: 'food', description: 'Taste street food at night markets', cost: 25, duration: 2, rating: 4.8, image: 'https://images.unsplash.com/photo-1552465011-b4e21bf6e79a?w=800' },

  // Rome Activities
  { name: 'Colosseum Tour', city: 'Rome', country: 'Italy', type: 'culture', description: 'Explore the ancient amphitheater', cost: 18, duration: 2, rating: 4.8, image: 'https://images.unsplash.com/photo-1529260830199-42c24126f198?w=800' },
  { name: 'Vatican Museums', city: 'Rome', country: 'Italy', type: 'culture', description: 'See the Sistine Chapel and art collections', cost: 20, duration: 3, rating: 4.9, image: 'https://images.unsplash.com/photo-1529260830199-42c24126f198?w=800' },
  { name: 'Pasta Making Class', city: 'Rome', country: 'Italy', type: 'food', description: 'Learn to make fresh pasta', cost: 65, duration: 3, rating: 4.9, image: 'https://images.unsplash.com/photo-1529260830199-42c24126f198?w=800' },
  { name: 'Trevi Fountain', city: 'Rome', country: 'Italy', type: 'sightseeing', description: 'Visit the famous fountain', cost: 0, duration: 0.5, rating: 4.6, image: 'https://images.unsplash.com/photo-1529260830199-42c24126f198?w=800' },
  { name: 'Gelato Tasting Tour', city: 'Rome', country: 'Italy', type: 'food', description: 'Taste the best gelato in Rome', cost: 30, duration: 2, rating: 4.8, image: 'https://images.unsplash.com/photo-1529260830199-42c24126f198?w=800' },

  // Istanbul Activities
  { name: 'Hagia Sophia', city: 'Istanbul', country: 'Turkey', type: 'culture', description: 'Visit the magnificent mosque-museum', cost: 15, duration: 2, rating: 4.8, image: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=800' },
  { name: 'Bosphorus Cruise', city: 'Istanbul', country: 'Turkey', type: 'sightseeing', description: 'Cruise between Europe and Asia', cost: 25, duration: 2, rating: 4.7, image: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=800' },
  { name: 'Grand Bazaar', city: 'Istanbul', country: 'Turkey', type: 'shopping', description: 'Shop at one of the world\'s oldest markets', cost: 0, duration: 3, rating: 4.6, image: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=800' },
  { name: 'Turkish Bath Experience', city: 'Istanbul', country: 'Turkey', type: 'culture', description: 'Traditional Turkish hammam experience', cost: 40, duration: 2, rating: 4.7, image: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=800' },
  { name: 'Turkish Food Tour', city: 'Istanbul', country: 'Turkey', type: 'food', description: 'Taste authentic Turkish cuisine', cost: 50, duration: 3, rating: 4.9, image: 'https://images.unsplash.com/photo-1524231757912-21f4fe3a7200?w=800' }
];

const connectDB = async () => {
  try {
    await mongoose.connect(config.MONGODB_URI);
    console.log('MongoDB Connected');
  } catch (error) {
    console.error('Error connecting to MongoDB:', error);
    process.exit(1);
  }
};

const seedDatabase = async () => {
  try {
    await connectDB();

    console.log('Clearing existing data...');
    await City.deleteMany({});
    await Activity.deleteMany({});

    console.log('Seeding cities...');
    const cities = await City.insertMany(citiesData);
    console.log(`Inserted ${cities.length} cities`);

    console.log('Seeding activities...');
    const activities = await Activity.insertMany(activitiesData);
    console.log(`Inserted ${activities.length} activities`);

    console.log('\n✅ Database seeded successfully!');
    console.log(`📊 Summary:`);
    console.log(`   - ${cities.length} cities`);
    console.log(`   - ${activities.length} activities`);
    console.log(`\n🌐 The application is ready to use!`);
    console.log(`💡 Users can create trips through the application UI.`);
    
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
};

seedDatabase();
