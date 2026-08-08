/* Localy — Kerala Comprehensive Destination Dataset */

const KERALA_DESTINATIONS = [
  { id: 'munnar', name: 'Munnar', region: 'Central Kerala', placesCount: 8, rating: 4.9, image: 'assets/bali.jpg', category: 'Nature & Tea', desc: 'Misty hills, tea plantations, and cool mountain air.' },
  { id: 'alleppey', name: 'Alleppey', region: 'South Kerala', placesCount: 7, rating: 4.95, image: 'assets/hero_bg.jpg', category: 'Backwaters', desc: 'Serene backwaters, houseboats, and village canoe rides.' },
  { id: 'kochi', name: 'Kochi', region: 'Central Kerala', placesCount: 9, rating: 4.85, image: 'assets/hero_bg.jpg', category: 'Culture & Heritage', desc: 'Colonial history, Chinese fishing nets, and vibrant art cafes.' },
  { id: 'wayanad', name: 'Wayanad', region: 'North Kerala', placesCount: 8, rating: 4.88, image: 'assets/bali.jpg', category: 'Wildlife & Caves', desc: 'Mist-capped mountains, ancient caves, and waterfalls.' },
  { id: 'thekkady', name: 'Thekkady', region: 'Central Kerala', placesCount: 6, rating: 4.82, image: 'assets/hero_bg.jpg', category: 'Spice & Wildlife', desc: 'Periyar tiger reserve, spice plantations, and elephant trails.' },
  { id: 'varkala', name: 'Varkala', region: 'South Kerala', placesCount: 6, rating: 4.92, image: 'assets/bali.jpg', category: 'Beaches & Cliffs', desc: 'Red cliffs overlooking the Arabian ocean and bohemian vibes.' },
  { id: 'kovalam', name: 'Kovalam', region: 'South Kerala', placesCount: 6, rating: 4.8, image: 'assets/hero_bg.jpg', category: 'Beaches & Resorts', desc: 'Crescent beaches, lighthouse views, and Ayurvedic wellness.' },
  { id: 'vagamon', name: 'Vagamon', region: 'Central Kerala', placesCount: 6, rating: 4.84, image: 'assets/bali.jpg', category: 'Pine Forests & Meadows', desc: 'Rolling green pine meadows and tranquil hill station walks.' },
  { id: 'thiruvananthapuram', name: 'Thiruvananthapuram', region: 'South Kerala', placesCount: 7, rating: 4.86, image: 'assets/hero_bg.jpg', category: 'Heritage & Royalty', desc: 'Historic palaces, Padmanabhaswamy temple, and art museums.' },
  { id: 'bekal', name: 'Bekal', region: 'North Kerala', placesCount: 5, rating: 4.79, image: 'assets/bali.jpg', category: 'Forts & Coastline', desc: 'Majestic sea-facing fort, quiet beaches, and aqua parks.' },
  { id: 'kozhikode', name: 'Kozhikode', region: 'North Kerala', placesCount: 6, rating: 4.91, image: 'assets/hero_bg.jpg', category: 'Culinary & History', desc: 'Historic spice port famous for Malabar biryani and beaches.' },
  { id: 'kannur', name: 'Kannur', region: 'North Kerala', placesCount: 6, rating: 4.83, image: 'assets/bali.jpg', category: 'Drive-in Beach & Theyyam', desc: 'Drive-in beach, Theyyam ritual arts, and colonial forts.' },
  { id: 'athirappilly', name: 'Athirappilly', region: 'Central Kerala', placesCount: 5, rating: 4.93, image: 'assets/hero_bg.jpg', category: 'Waterfalls & Jungle', desc: 'The Niagara of India set inside lush rainforests.' },
  { id: 'idukki', name: 'Idukki', region: 'Central Kerala', placesCount: 6, rating: 4.87, image: 'assets/bali.jpg', category: 'Dams & Peaks', desc: 'Arch dam, high altitude meadows, and panoramic view points.' },
  { id: 'silentvalley', name: 'Silent Valley', region: 'North Kerala', placesCount: 4, rating: 4.94, image: 'assets/hero_bg.jpg', category: 'Rainforest & Trekking', desc: 'Pristine evergreen rainforest bio-reserve and wildlife.' }
];

const KERALA_SPOTS = [
  // MUNNAR
  { id: 'm1', name: 'Munnar Tea Gardens', destination: 'Munnar', category: 'Nature', rating: 4.9, verified: true, desc: 'Endless rolling emerald tea plantations stretching across misty mountain hillsides.', image: 'assets/bali.jpg', tags: ['tea', 'nature', 'photography'], coordinates: { lat: 10.0889, lng: 77.0595 } },
  { id: 'm2', name: 'Eravikulam National Park', destination: 'Munnar', category: 'Wildlife', rating: 4.85, verified: true, desc: 'Home to the endangered Nilgiri Tahr mountain goat and Neelakurinji blooms.', image: 'assets/hero_bg.jpg', tags: ['wildlife', 'nature', 'trekking'], coordinates: { lat: 10.1500, lng: 77.0600 } },
  { id: 'm3', name: 'Mattupetty Dam', destination: 'Munnar', category: 'Nature', rating: 4.75, verified: true, desc: 'Scenic water reservoir flanked by tea estates and speedboating facilities.', image: 'assets/bali.jpg', tags: ['dam', 'boating', 'family'], coordinates: { lat: 10.1064, lng: 77.1235 } },
  { id: 'm4', name: 'Top Station', destination: 'Munnar', category: 'Nature', rating: 4.92, verified: true, desc: 'Highest point in Munnar offering panoramic cloud-bed views of neighboring Tamil Nadu.', image: 'assets/hero_bg.jpg', tags: ['viewpoint', 'clouds', 'photography'], coordinates: { lat: 10.1230, lng: 77.2430 } },
  { id: 'm5', name: 'Echo Point', destination: 'Munnar', category: 'Nature', rating: 4.65, verified: false, desc: 'Natural echo phenomenon surrounded by serene lake waters and lush forest trees.', image: 'assets/bali.jpg', tags: ['echo', 'lake', 'nature'], coordinates: { lat: 10.1140, lng: 77.1500 } },
  { id: 'm6', name: 'Kundala Lake', destination: 'Munnar', category: 'Nature', rating: 4.78, verified: true, desc: 'Picturesque arch dam lake where Kashmiri Shikara boats float on placid waters.', image: 'assets/hero_bg.jpg', tags: ['lake', 'shikara', 'romance'], coordinates: { lat: 10.1340, lng: 77.1820 } },
  { id: 'm7', name: 'Anamudi Peak', destination: 'Munnar', category: 'Adventure', rating: 4.95, verified: true, desc: 'The highest peak in South India standing tall at 2,695 meters.', image: 'assets/bali.jpg', tags: ['peak', 'trekking', 'highland'], coordinates: { lat: 10.1700, lng: 77.0600 } },
  { id: 'm8', name: 'Tea Museum', destination: 'Munnar', category: 'Heritage', rating: 4.7, verified: true, desc: 'Historical tea processing museum showcasing colonial machinery and tea tasting.', image: 'assets/hero_bg.jpg', tags: ['history', 'tea', 'museum'], coordinates: { lat: 10.0800, lng: 77.0600 } },

  // ALLEPPEY
  { id: 'a1', name: 'Alappuzha Backwaters', destination: 'Alleppey', category: 'Backwaters', rating: 4.96, verified: true, desc: 'World-famous palm-fringed backwater canals and peaceful palm islands.', image: 'assets/hero_bg.jpg', tags: ['backwaters', 'canoe', 'nature'], coordinates: { lat: 9.4981, lng: 76.3388 } },
  { id: 'a2', name: 'Houseboat Cruises', destination: 'Alleppey', category: 'Local Experience', rating: 4.9, verified: true, desc: 'Overnight traditional Kettuvallam luxury wooden boat stay with private chef.', image: 'assets/hero_bg.jpg', tags: ['houseboat', 'luxury', 'food'], coordinates: { lat: 9.4900, lng: 76.3400 } },
  { id: 'a3', name: 'Alappuzha Beach', destination: 'Alleppey', category: 'Beach', rating: 4.72, verified: true, desc: 'Historic 150-year-old wooden pier extending into the Arabian Sea with sunset views.', image: 'assets/bali.jpg', tags: ['beach', 'pier', 'sunset'], coordinates: { lat: 9.4920, lng: 76.3180 } },
  { id: 'a4', name: 'Marari Beach', destination: 'Alleppey', category: 'Beach', rating: 4.88, verified: true, desc: 'Quiet, secluded coconut-palm beach away from city crowds.', image: 'assets/bali.jpg', tags: ['beach', 'tranquil', 'relax'], coordinates: { lat: 9.6000, lng: 76.2900 } },
  { id: 'a5', name: 'Pathiramanal Island', destination: 'Alleppey', category: 'Nature', rating: 4.81, verified: true, desc: 'Uninhabited birdwatcher sanctuary island in the middle of Vembanad lake.', image: 'assets/hero_bg.jpg', tags: ['island', 'birds', 'boat'], coordinates: { lat: 9.6200, lng: 76.3900 } },
  { id: 'a6', name: 'Kuttanad', destination: 'Alleppey', category: 'Culture', rating: 4.93, verified: true, desc: 'The rice bowl of Kerala, famous for farming below sea level along green canals.', image: 'assets/hero_bg.jpg', tags: ['farming', 'paddy', 'culture'], coordinates: { lat: 9.3500, lng: 76.4000 } },
  { id: 'a7', name: 'Vembanad Lake', destination: 'Alleppey', category: 'Backwaters', rating: 4.89, verified: true, desc: 'India’s longest lake host to the annual energetic Nehru Trophy Snake Boat Race.', image: 'assets/hero_bg.jpg', tags: ['lake', 'snakeboat', 'water'], coordinates: { lat: 9.6000, lng: 76.4000 } },

  // KOCHI
  { id: 'k1', name: 'Fort Kochi', destination: 'Kochi', category: 'Heritage', rating: 4.9, verified: true, desc: 'Colonial heritage quarter with Dutch villas, Portuguese churches, and art cafes.', image: 'assets/hero_bg.jpg', tags: ['heritage', 'art', 'cafes'], coordinates: { lat: 9.9658, lng: 76.2421 } },
  { id: 'k2', name: 'Chinese Fishing Nets', destination: 'Kochi', category: 'Culture', rating: 4.82, verified: true, desc: 'Iconic cantilevered fishing nets introduced by 14th-century Chinese traders.', image: 'assets/hero_bg.jpg', tags: ['nets', 'fishing', 'sunset'], coordinates: { lat: 9.9680, lng: 76.2440 } },
  { id: 'k3', name: 'Mattancherry Palace', destination: 'Kochi', category: 'Heritage', rating: 4.75, verified: true, desc: 'Portuguese-built palace known as Dutch Palace featuring ancient Hindu murals.', image: 'assets/bali.jpg', tags: ['palace', 'history', 'murals'], coordinates: { lat: 9.9580, lng: 76.2590 } },
  { id: 'k4', name: 'Jew Town & Synagogue', destination: 'Kochi', category: 'Culture', rating: 4.88, verified: true, desc: 'Quaint antique market street leading to the 1568 Paradesi Synagogue.', image: 'assets/hero_bg.jpg', tags: ['antiques', 'synagogue', 'shopping'], coordinates: { lat: 9.9570, lng: 76.2600 } },
  { id: 'k5', name: 'Cherai Beach', destination: 'Kochi', category: 'Beach', rating: 4.78, verified: true, desc: 'Clean Golden beach where backwaters meet the Arabian Sea, frequented by dolphins.', image: 'assets/bali.jpg', tags: ['beach', 'dolphins', 'swimming'], coordinates: { lat: 10.1400, lng: 76.1700 } },

  // VARKALA
  { id: 'v1', name: 'Varkala Cliff', destination: 'Varkala', category: 'Beach', rating: 4.95, verified: true, desc: 'Dramatic red sandstone cliffs overlooking golden sand beach and seafood shacks.', image: 'assets/bali.jpg', tags: ['cliff', 'beach', 'sunset'], coordinates: { lat: 8.7338, lng: 76.7164 } },
  { id: 'v2', name: 'Papanasam Beach', destination: 'Varkala', category: 'Spiritual', rating: 4.86, verified: true, desc: 'Holy natural spring beach believed to wash away sins.', image: 'assets/hero_bg.jpg', tags: ['holy', 'beach', 'spring'], coordinates: { lat: 8.7300, lng: 76.7150 } },

  // WAYANAD
  { id: 'w1', name: 'Edakkal Caves', destination: 'Wayanad', category: 'Heritage', rating: 4.88, verified: true, desc: 'Neolithic age rock engravings dating back to 6000 BCE high up Ambukuthi hill.', image: 'assets/hero_bg.jpg', tags: ['caves', 'history', 'trekking'], coordinates: { lat: 11.6264, lng: 76.2346 } },
  { id: 'w2', name: 'Banasura Sagar Dam', destination: 'Wayanad', category: 'Nature', rating: 4.82, verified: true, desc: 'Largest earthen dam in India set against majestic Banasura hills.', image: 'assets/bali.jpg', tags: ['dam', 'boating', 'mountains'], coordinates: { lat: 11.6700, lng: 75.9500 } },

  // ATHIRAPPILLY
  { id: 'ath1', name: 'Athirappilly Waterfalls', destination: 'Athirappilly', category: 'Nature', rating: 4.96, verified: true, desc: 'Thundering 80-foot majestic waterfall surrounded by dense rainforest canopy.', image: 'assets/hero_bg.jpg', tags: ['waterfall', 'nature', 'jungle'], coordinates: { lat: 10.2851, lng: 76.5698 } }
];

const KERALA_LOCAL_GUIDES = [
  { id: 'g1', name: 'Rohan Nair', location: 'Alleppey, Kerala', avatar: 'assets/guide1.jpg', expertise: 'Backwaters & Canoe', rating: 4.95, reviews: 142, recommendationsCount: 48, verified: true, badge: 'Gold Contributor 🏅' },
  { id: 'g2', name: 'Ananya Varma', location: 'Fort Kochi, Kerala', avatar: 'assets/guide1.jpg', expertise: 'Art, Heritage & Food', rating: 4.92, reviews: 98, recommendationsCount: 36, verified: true, badge: 'Heritage Specialist 🏛️' },
  { id: 'g3', name: 'Vishnu Pillai', location: 'Munnar, Kerala', avatar: 'assets/guide1.jpg', expertise: 'Trekking & Tea Estates', rating: 4.89, reviews: 115, recommendationsCount: 42, verified: true, badge: 'Mountain Guide ⛰️' },
  { id: 'g4', name: 'Maya Menon', location: 'Varkala, Kerala', avatar: 'assets/guide1.jpg', expertise: 'Yoga & Hidden Beaches', rating: 4.96, reviews: 180, recommendationsCount: 54, verified: true, badge: 'Top 1% Host 🌟' }
];

const KERALA_HIDDEN_GEMS = [
  { id: 'hg1', name: 'Maravanthuruth Water Street', location: 'Kottayam, Kerala', rating: 4.94, image: 'assets/hero_bg.jpg', desc: 'Pioneer community-led street art & canal kayak trail.' },
  { id: 'hg2', name: 'Kolukkumalai Sunrise Peak', location: 'Munnar Border', rating: 4.98, image: 'assets/bali.jpg', desc: 'World’s highest organic tea estate accessible by 4x4 jeep safari.' },
  { id: 'hg3', name: 'Munroe Island Secret Cut', location: 'Kollam, Kerala', rating: 4.91, image: 'assets/hero_bg.jpg', desc: 'Low-bridge hand-paddled tiny mangrove channels.' }
];

const KERALA_FOOD = [
  { id: 'f1', name: 'Appam & Vegetable/Meat Stew', region: 'Central Kerala', image: 'assets/hero_bg.jpg', desc: 'Soft bowl-shaped lace pancakes served with aromatic coconut milk stew.' },
  { id: 'f2', name: 'Traditional Kerala Sadya', region: 'Statewide', image: 'assets/bali.jpg', desc: 'Grand vegetarian feast served on banana leaf with 24+ traditional dishes.' },
  { id: 'f3', name: 'Malabar Chicken Biryani', region: 'Kozhikode', image: 'assets/hero_bg.jpg', desc: 'Fragrant Kaima rice biryani layered with spices and caramelized onions.' },
  { id: 'f4', name: 'Puttu & Kadala Curry', region: 'Statewide', image: 'assets/bali.jpg', desc: 'Steamed rice flour cylinder with grated coconut paired with spicy black chickpea curry.' },
  { id: 'f5', name: 'Karimeen Pollichathu', region: 'Alleppey Backwaters', image: 'assets/hero_bg.jpg', desc: 'Pearl spot fish marinated in spicy masala and pan-seared wrapped in banana leaf.' },
  { id: 'f6', name: 'Kerala Parotta & Beef Fry', region: 'Statewide', image: 'assets/bali.jpg', desc: 'Flaky layered flatbread served with slow-roasted spicy coconut beef fry.' },
  { id: 'f7', name: 'Pazham Pori & Beef Curry', region: 'Kochi & Kottayam', image: 'assets/hero_bg.jpg', desc: 'Crispy sweet banana fritters paired unexpectedly with savory curry.' },
  { id: 'f8', name: 'Kappa & Fish Curry', region: 'South Kerala', image: 'assets/bali.jpg', desc: 'Boiled mashed tapioca served with fiery red Kerala fish curry.' }
];
