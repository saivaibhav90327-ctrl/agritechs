const API_BASE = 'http://localhost:3000/api';

// Robust Mock Data for Offline Preview
const MOCK_DATA = {
  sensors: {
    soilMoisture: 68,
    humidity: 45,
    temp: 32,
    ph: 6.8,
    waterLevel: 85,
    lastUpdate: new Date().toISOString()
  },
  weather: {
    temp: 31,
    condition: 'Partly Cloudy',
    humidity: 50,
    wind: 12,
    forecast: [
      { day: 'Mon', temp: 32, cond: 'Sunny' },
      { day: 'Tue', temp: 30, cond: 'Rain' },
      { day: 'Wed', temp: 29, cond: 'Cloudy' }
    ]
  },
  motors: [
    { id: 1, name: 'North Motor', status: 'OFF', zone: 'Zone A' },
    { id: 2, name: 'South Motor', status: 'ON', zone: 'Zone B' }
  ],
  crops: [
    { id: 1, name: 'Rice (Kharif)', health: 'Excellent', water: 'Optimal' },
    { id: 2, name: 'Maize (Kharif)', health: 'Good', water: 'Low' }
  ],
  zones: [
    { id: 'a', name: 'North field', health: 85, moisture: 60 },
    { id: 'b', name: 'South field', health: 92, moisture: 75 }
  ],
  schemes: [
    { id: 1, title: 'PM Kisan Nidhi', amount: '₹6000/year', status: 'Active' },
    { id: 2, title: 'Crop Insurance', amount: 'Full Cover', status: 'Eligible' }
  ],
  products: {
    seeds: [{ id: 1, name: 'Organic Hybrid Rice', price: 1200 }],
    fertilizers: [{ id: 1, name: 'Urea Premium', price: 450 }]
  }
};

const API = {
  async fetchSensors() {
    try {
      const res = await fetch(`${API_BASE}/sensors`);
      if (!res.ok) throw new Error();
      return await res.json();
    } catch (e) {
      console.warn("Backend offline, using mock sensors");
      return MOCK_DATA.sensors;
    }
  },

  async fetchWeather() {
    try {
      const res = await fetch(`${API_BASE}/weather`);
      if (!res.ok) throw new Error();
      return await res.json();
    } catch (e) {
      console.warn("Backend offline, using mock weather");
      return MOCK_DATA.weather;
    }
  },

  async fetchMotors() {
    try {
      const res = await fetch(`${API_BASE}/motors`);
      if (!res.ok) throw new Error();
      return await res.json();
    } catch (e) {
      return MOCK_DATA.motors;
    }
  },

  async toggleMotor(id) {
    try {
      const res = await fetch(`${API_BASE}/motors/toggle`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id })
      });
      return await res.json();
    } catch (e) {
      const motor = MOCK_DATA.motors.find(m => m.id === id);
      if (motor) motor.status = motor.status === 'ON' ? 'OFF' : 'ON';
      return { success: true, motor };
    }
  },

  async fetchCrops() {
    try {
      const res = await fetch(`${API_BASE}/crops`);
      if (!res.ok) throw new Error();
      return await res.json();
    } catch (e) {
      return MOCK_DATA.crops;
    }
  },

  fetchZones: async () => {
    try {
      const response = await fetch(`${API_BASE}/zones`);
      return await response.json();
    } catch (e) {
      return MOCK_DATA.zones;
    }
  },
  fetchSchemes: async () => {
    try {
      const response = await fetch(`${API_BASE}/schemes`);
      return await response.json();
    } catch (e) {
      return MOCK_DATA.schemes;
    }
  },
  fetchProducts: async () => {
    try {
      const response = await fetch(`${API_BASE}/products`);
      return await response.json();
    } catch (e) {
      return MOCK_DATA.products;
    }
  }
};

window.AgroAPI = API;
