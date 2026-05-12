const path = require('path');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });
const express = require('express');
const cors = require('cors');
const mockData = require('./mockData');
const { sendOtpToPhone } = require('./otpNotify');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Serve static files from the root directory (temporary until folder restructure)
app.use(express.static(path.join(__dirname, '..')));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'index.html'));
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok', app: 'AgroSphere' });
});

app.post('/api/otp/send', async (req, res) => {
  const rawPhone = (req.body && req.body.phone) || '';
  const otp = (req.body && req.body.otp) || '';
  const digits = String(rawPhone).replace(/\D/g, '');
  const phone10 = digits.length >= 10 ? digits.slice(-10) : '';
  if (phone10.length !== 10) {
    return res.status(400).json({ success: false, message: 'Invalid mobile number' });
  }
  if (!/^\d{6}$/.test(String(otp))) {
    return res.status(400).json({ success: false, message: 'Invalid OTP format' });
  }
  try {
    const result = await sendOtpToPhone(phone10, String(otp));
    const channelLabel =
      result.channels && result.channels.length
        ? result.channels.join(' + ')
        : null;
    return res.json({
      success: true,
      demo: !!result.demo,
      channels: result.channels || [],
      message: result.demo
        ? result.error || 'Delivery not configured — use demo OTP from screen'
        : `OTP sent via ${channelLabel}`,
    });
  } catch (e) {
    console.error('otp/send', e);
    return res.status(500).json({ success: false, message: e.message || 'Send failed' });
  }
});

// API Endpoints
app.get('/api/sensors', (req, res) => {
  res.json(mockData.getSensors());
});

app.get('/api/weather', (req, res) => {
  res.json(mockData.getWeather());
});

app.get('/api/crops', (req, res) => res.json(mockData.getCrops()));
app.get('/api/zones', (req, res) => res.json(mockData.getZones()));
app.get('/api/products', (req, res) => res.json(mockData.getProducts()));
app.get('/api/schemes', (req, res) => res.json(mockData.getSchemes()));

app.get('/api/motors', (req, res) => {
  res.json(mockData.getMotors());
});

app.post('/api/motors/toggle', (req, res) => {
  const { id } = req.body;
  const motor = mockData.toggleMotor(id);
  if (motor) {
    res.json({ success: true, motor });
  } else {
    res.status(404).json({ success: false, message: 'Motor not found' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
