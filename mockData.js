let sensors = {
  moisture:    { val: 68, min: 20, max: 95, unit: '%',   drift: 0.5 },
  temperature: { val: 32, min: 22, max: 42, unit: '°C',  drift: 0.3 },
  humidity:    { val: 74, min: 40, max: 95, unit: '%',   drift: 0.6 },
  ph:          { val: 6.8,min: 5.5,max: 8.2,unit: '',   drift: 0.02 },
  waterLevel:  { val: 76, min: 10, max: 100,unit: '%',  drift: 0.4 },
  windSpeed:   { val: 12, min: 0,  max: 40, unit: 'km/h',drift: 1.2 },
};

let motors = [
  { id: 1, name: 'Main Pump',     zone: 'North Field',  on: true,  runtime: 142 },
  { id: 2, name: 'Borewell Pump', zone: 'South Field',  on: false, runtime: 0   },
  { id: 3, name: 'Drip Motor',    zone: 'East Field',   on: true,  runtime: 88  },
  { id: 4, name: 'Sprinkler',     zone: 'West Garden',  on: false, runtime: 0   },
];

const crops = [
  { name: 'Paddy (Rice)',  emoji: '🌾', season: 'Kharif', water: 'High',   soil: 'Clay Loam',  days: 120, profit: '₹28,000/acre', ai_score: 92 },
  { name: 'Maize',         emoji: '🌽', season: 'Kharif', water: 'Medium', soil: 'Sandy Loam', days: 90,  profit: '₹18,000/acre', ai_score: 87 },
  { name: 'Groundnut',     emoji: '🥜', season: 'Kharif', water: 'Low',    soil: 'Sandy',      days: 110, profit: '₹22,000/acre', ai_score: 84 },
  { name: 'Wheat',         emoji: '🌿', season: 'Rabi',   water: 'Medium', soil: 'Clay Loam',  days: 130, profit: '₹24,000/acre', ai_score: 89 },
  { name: 'Chickpea',      emoji: '🫘', season: 'Rabi',   water: 'Low',    soil: 'Sandy Loam', days: 100, profit: '₹20,000/acre', ai_score: 81 },
  { name: 'Sunflower',     emoji: '🌻', season: 'Rabi',   water: 'Medium', soil: 'Loam',       days: 95,  profit: '₹19,000/acre', ai_score: 78 },
  { name: 'Watermelon',    emoji: '🍉', season: 'Zaid',   water: 'High',   soil: 'Sandy Loam', days: 70,  profit: '₹15,000/acre', ai_score: 75 },
  { name: 'Cucumber',      emoji: '🥒', season: 'Zaid',   water: 'Medium', soil: 'Loam',       days: 60,  profit: '₹12,000/acre', ai_score: 72 },
  { name: 'Cotton',        emoji: '🌸', season: 'Kharif', water: 'Medium', soil: 'Black Soil', days: 180, profit: '₹35,000/acre', ai_score: 91 },
  { name: 'Sugarcane',     emoji: '🎋', season: 'Kharif', water: 'High',   soil: 'Clay',       days: 365, profit: '₹45,000/acre', ai_score: 88 },
];

const weather = {
  current: { temp: 32, feels: 36, humidity: 74, wind: 12, condition: 'Partly Cloudy', icon: '⛅', uv: 8, rain: 72 },
  forecast: [
    { day: 'Today',  icon: '⛅', hi: 33, lo: 24, rain: 72, label: 'Partly Cloudy' },
    { day: 'Tue',    icon: '🌧️', hi: 28, lo: 21, rain: 90, label: 'Heavy Rain' },
    { day: 'Wed',    icon: '🌦️', hi: 30, lo: 22, rain: 60, label: 'Showers' },
    { day: 'Thu',    icon: '🌤️', hi: 34, lo: 25, rain: 15, label: 'Sunny' },
    { day: 'Fri',    icon: '☀️', hi: 37, lo: 27, rain: 5,  label: 'Hot & Sunny' },
    { day: 'Sat',    icon: '⛅', hi: 35, lo: 26, rain: 20, label: 'Mostly Cloudy' },
    { day: 'Sun',    icon: '🌧️', hi: 29, lo: 21, rain: 80, label: 'Rain' },
  ]
};

// Simulation Tick
setInterval(() => {
  Object.values(sensors).forEach(s => {
    s.val += (Math.random() - 0.5) * s.drift * 2;
    s.val = Math.max(s.min, Math.min(s.max, s.val));
  });
}, 3000);

const zones = [
  { name: 'North Field', coords: [[17.395,78.475],[17.400,78.490],[17.392,78.495],[17.387,78.480]], ndvi: 0.78, moisture: 72, color: '#22c55e', status: 'Excellent' },
  { name: 'East Field',  coords: [[17.385,78.495],[17.390,78.505],[17.380,78.508],[17.375,78.498]], ndvi: 0.54, moisture: 32, color: '#f59e0b', status: 'Stress' },
  { name: 'South Field', coords: [[17.370,78.480],[17.375,78.490],[17.368,78.498],[17.362,78.488]], ndvi: 0.68, moisture: 61, color: '#00d4aa', status: 'Good' },
  { name: 'West Field',  coords: [[17.382,78.468],[17.388,78.478],[17.378,78.482],[17.372,78.472]], ndvi: 0.81, moisture: 79, color: '#22c55e', status: 'Excellent' },
];

const products = {
  seeds: [
    { name:'Paddy IR-64 (2kg)',       emoji:'🌾', price:'₹480',  unit:'per bag', rating:4.8, reviews:2140, seller:'State Seeds Corp',  badge:'bestseller' },
    { name:'Maize DKC 9108 (1kg)',    emoji:'🌽', price:'₹820',  unit:'per bag', rating:4.7, reviews:1820, seller:'Dekalb Seeds',       badge:'ai-pick' },
    { name:'Cotton CH-1738 (450g)',   emoji:'🌸', price:'₹1,200',unit:'per bag', rating:4.6, reviews:943,  seller:'Mahyco Seeds',       badge:'' },
    { name:'Groundnut TMV-2 (30kg)',  emoji:'🥜', price:'₹1,800',unit:'per bag', rating:4.5, reviews:721,  seller:'TNAU',              badge:'' },
    { name:'Wheat GW-322 (5kg)',      emoji:'🌿', price:'₹320',  unit:'per bag', rating:4.9, reviews:3200, seller:'BARI Punjab',        badge:'bestseller' },
    { name:'Chickpea JG-14 (3kg)',    emoji:'🫘', price:'₹560',  unit:'per bag', rating:4.6, reviews:890,  seller:'JNKVV',             badge:'' },
    { name:'Sunflower KBSH-44 (4kg)',emoji:'🌻', price:'₹640',  unit:'per bag', rating:4.4, reviews:540,  seller:'Karnataka Seeds',    badge:'' },
    { name:'Tomato Hybrid (10g)',     emoji:'🍅', price:'₹280',  unit:'per pkt', rating:4.7, reviews:1640, seller:'Syngenta India',     badge:'ai-pick' },
  ],
  fertilizers: [
    { name:'Urea (50kg bag)',         emoji:'💊', price:'₹340',  unit:'per bag', rating:4.9, reviews:5200, seller:'IFFCO',             badge:'bestseller' },
    { name:'DAP 18-46-0 (50kg)',      emoji:'🧪', price:'₹1,480',unit:'per bag', rating:4.8, reviews:4100, seller:'IFFCO',             badge:'bestseller' },
    { name:'NPK 15-15-15 (50kg)',     emoji:'🔬', price:'₹1,200',unit:'per bag', rating:4.7, reviews:2800, seller:'Coromandel',        badge:'ai-pick' },
    { name:'MOP Potash (50kg)',       emoji:'🪨', price:'₹980',  unit:'per bag', rating:4.6, reviews:1600, seller:'IPL',               badge:'' },
    { name:'Neem-Coated Urea (50kg)',emoji:'🌿', price:'₹420',  unit:'per bag', rating:4.8, reviews:3100, seller:'Kribhco',           badge:'ai-pick' },
    { name:'Sulphur 90% (25kg)',      emoji:'🟡', price:'₹720',  unit:'per bag', rating:4.5, reviews:920,  seller:'Coromandel',        badge:'' },
    { name:'Zinc Sulphate (25kg)',    emoji:'⚡', price:'₹840',  unit:'per bag', rating:4.7, reviews:1200, seller:'FACT',              badge:'' },
    { name:'Boron 20% (1kg)',         emoji:'🔵', price:'₹280',  unit:'per pkt', rating:4.4, reviews:480,  seller:'Multiplex',         badge:'' },
  ],
  equipment: [
    { name:'ESP32 Soil Sensor Kit',   emoji:'📡', price:'₹2,400',unit:'per unit',rating:4.8, reviews:820,  seller:'AgroSphere IoT',    badge:'ai-pick' },
    { name:'Drip Irrigation Set (1ac)',emoji:'💧',price:'₹8,500',unit:'per acre',rating:4.7, reviews:1640, seller:'Jain Irrigation',   badge:'bestseller' },
    { name:'Solar Water Pump (1HP)',  emoji:'☀️', price:'₹22,000',unit:'per unit',rating:4.6, reviews:640,  seller:'Tata Power',        badge:'' },
    { name:'Sprinkler Set (1ac)',     emoji:'🚿', price:'₹4,200',unit:'per acre',rating:4.5, reviews:920,  seller:'Rain Bird India',   badge:'' },
    { name:'Soil pH Meter',           emoji:'🔬', price:'₹1,200',unit:'per unit',rating:4.7, reviews:2100, seller:'Lutron',            badge:'ai-pick' },
    { name:'Weather Station Mini',    emoji:'🌦️', price:'₹6,800',unit:'per unit',rating:4.8, reviews:480,  seller:'Davis Instruments', badge:'' },
    { name:'Drone Crop Sprayer 10L',  emoji:'🚁', price:'₹1,80,000',unit:'per unit',rating:4.9, reviews:340,seller:'XAG India',        badge:'bestseller' },
    { name:'GSM Motor Controller',    emoji:'⚡', price:'₹3,200',unit:'per unit',rating:4.6, reviews:1200, seller:'AgroSphere IoT',    badge:'ai-pick' },
  ],
  pesticides: [
    { name:'Imidacloprid 17.8% SL',  emoji:'🐛', price:'₹380',  unit:'per 250ml',rating:4.7,reviews:1840, seller:'Bayer CropScience',badge:'bestseller' },
    { name:'Mancozeb 75% WP (1kg)',   emoji:'🍂', price:'₹240',  unit:'per kg',  rating:4.6, reviews:2200, seller:'Dhanuka',           badge:'' },
    { name:'Neem Oil 3000ppm (1L)',   emoji:'🌿', price:'₹320',  unit:'per litre',rating:4.8,reviews:3100, seller:'Agro-Bio',          badge:'ai-pick' },
    { name:'Lambda-cyhalothrin 5%',   emoji:'💊', price:'₹480',  unit:'per 250ml',rating:4.5,reviews:920,  seller:'Syngenta',          badge:'' },
    { name:'Tricyclazole 75% WP',     emoji:'🔴', price:'₹560',  unit:'per 100g', rating:4.7,reviews:1100, seller:'Crystal Crop',      badge:'' },
    { name:'Hexaconazole 5% SC',      emoji:'🟣', price:'₹620',  unit:'per 200ml',rating:4.6,reviews:740,  seller:'PI Industries',     badge:'' },
    { name:'Thiamethoxam 25% WG',     emoji:'🟡', price:'₹840',  unit:'per 100g', rating:4.8,reviews:1600, seller:'Syngenta',          badge:'bestseller' },
    { name:'Chlorpyrifos 50% EC',     emoji:'🟠', price:'₹280',  unit:'per 500ml',rating:4.4,reviews:1200, seller:'Coromandel',        badge:'' },
  ]
};

const schemes = [
  { name:'PM-KISAN', ministry:'Agri Ministry', benefit:'₹6,000/year direct transfer', eligible:true,  deadline:'Dec 2026',  emoji:'🏛️' },
  { name:'PMFBY – Crop Insurance', ministry:'Finance Ministry', benefit:'Premium 2% of sum insured', eligible:true, deadline:'Jul 2026', emoji:'🛡️' },
  { name:'Pradhan Mantri Krishi Sinchai', ministry:'Jal Shakti', benefit:'Drip & Sprinkler 55% subsidy', eligible:true, deadline:'Mar 2027', emoji:'💧' },
  { name:'Rythu Bandhu (TS)', ministry:'Telangana Govt', benefit:'₹10,000/acre/season', eligible:true, deadline:'Jun 2026', emoji:'🌾' },
  { name:'PKVY Organic Mission', ministry:'Agri Ministry', benefit:'₹50,000/ha over 3 yrs', eligible:false, deadline:'Aug 2026', emoji:'🌿' },
  { name:'Soil Health Card', ministry:'Agri Ministry', benefit:'Free soil testing + advisory', eligible:true, deadline:'Ongoing', emoji:'🔬' },
];

module.exports = {
  getSensors: () => {
    const formatted = {};
    for (const [k, v] of Object.entries(sensors)) {
      formatted[k] = +v.val.toFixed(k === 'ph' ? 1 : 0);
    }
    return formatted;
  },
  getWeather: () => weather,
  getMotors: () => motors,
  toggleMotor: (id) => {
    const m = motors.find(m => m.id === id);
    if (m) {
      m.on = !m.on;
      m.runtime = m.on ? 0 : m.runtime;
    }
    return m;
  },
  getCrops: () => crops,
  getZones: () => zones,
  getProducts: () => products,
  getSchemes: () => schemes,
};
