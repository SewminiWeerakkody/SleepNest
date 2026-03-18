// =====================================================
// SleepNest Mock Data Generator
// =====================================================

// Helper utilities
const clamp = (val, min, max) => Math.min(Math.max(val, min), max);
const rand = (min, max) => Math.random() * (max - min) + min;
const randInt = (min, max) => Math.floor(rand(min, max + 1));

// Comfort score calculation
export const calcComfortScore = (temp, humidity, noise, light) => {
  const tempScore = temp >= 20 && temp <= 24 ? 100 : temp < 20 ? clamp(100 - (20 - temp) * 15, 0, 100) : clamp(100 - (temp - 24) * 15, 0, 100);
  const humScore = humidity >= 45 && humidity <= 60 ? 100 : humidity < 45 ? clamp(100 - (45 - humidity) * 3, 0, 100) : clamp(100 - (humidity - 60) * 3, 0, 100);
  const noiseScore = noise <= 35 ? 100 : clamp(100 - (noise - 35) * 3, 0, 100);
  const lightScore = light <= 5 ? 100 : clamp(100 - (light - 5) * 5, 0, 100);
  return Math.round(tempScore * 0.3 + humScore * 0.25 + noiseScore * 0.3 + lightScore * 0.15);
};

// Generate 24h of sensor readings (every 30s = 2880 entries)
const generateSensorReadings = () => {
  const readings = [];
  const now = new Date();
  now.setHours(now.getHours() - 24);
  now.setMinutes(0, 0, 0);

  let temp = 22.0;
  let humidity = 55.0;
  let noise = 28.0;
  let light = 3.0;

  for (let i = 0; i < 2880; i++) {
    const ts = new Date(now.getTime() + i * 30000);
    const hour = ts.getHours();
    const isNight = hour >= 21 || hour < 7;

    // Temperature: slow drift + occasional spike
    temp += rand(-0.08, 0.08);
    if (hour >= 6 && hour < 8) temp += 0.05; // morning warmup
    if (hour >= 14 && hour < 16) temp += 0.03; // afternoon warmup
    if (Math.random() < 0.005) temp += rand(1.5, 3.0); // occasional spike
    temp = clamp(temp, 20.0, 28.0);

    // Humidity: slow variation
    humidity += rand(-0.15, 0.15);
    humidity = clamp(humidity, 45.0, 70.0);

    // Noise: quiet baseline with random spikes
    noise = rand(24, 33);
    if (Math.random() < 0.015) noise = rand(55, 72); // spike

    // Light: low at night, higher during day
    if (isNight) {
      light = rand(1, 5);
    } else if (hour >= 7 && hour < 9) {
      light = rand(10, 25);
    } else {
      light = rand(15, 40);
    }

    const motion = Math.random() < (isNight ? 0.02 : 0.05);
    const comfort = calcComfortScore(temp, humidity, noise, light);

    readings.push({
      ts: ts.toISOString(),
      time: ts.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      hour,
      temp: parseFloat(temp.toFixed(1)),
      humidity: parseFloat(humidity.toFixed(1)),
      noise: parseFloat(noise.toFixed(1)),
      light: parseFloat(light.toFixed(1)),
      motion,
      comfort,
    });
  }
  return readings;
};

export const sensorReadings = generateSensorReadings();

// Last 6 hours (720 readings), downsampled to every 5 min (72 points)
export const last6hData = sensorReadings
  .slice(-720)
  .filter((_, i) => i % 10 === 0)
  .map(r => ({
    time: r.time,
    temp: r.temp,
    humidity: r.humidity,
    noise: r.noise,
    light: r.light,
    comfort: r.comfort,
  }));

// Today's hourly averages
export const hourlyAverages = Array.from({ length: 24 }, (_, h) => {
  const hourReadings = sensorReadings.filter(r => r.hour === h);
  if (hourReadings.length === 0) return null;
  const avg = arr => parseFloat((arr.reduce((a, b) => a + b, 0) / arr.length).toFixed(1));
  return {
    hour: h,
    time: `${h.toString().padStart(2, '0')}:00`,
    temp: avg(hourReadings.map(r => r.temp)),
    humidity: avg(hourReadings.map(r => r.humidity)),
    noise: avg(hourReadings.map(r => r.noise)),
    light: avg(hourReadings.map(r => r.light)),
    comfort: Math.round(avg(hourReadings.map(r => r.comfort))),
    noiseSpikes: hourReadings.filter(r => r.noise > 50).length,
  };
}).filter(Boolean);

// Past 7 days daily averages
export const weeklyData = [
  { day: 'Mon', date: 'Mar 11', temp: 22.4, humidity: 57, noise: 28.2, comfort: 91, noiseSpikes: 4 },
  { day: 'Tue', date: 'Mar 12', temp: 23.1, humidity: 55, noise: 29.8, comfort: 88, noiseSpikes: 7 },
  { day: 'Wed', date: 'Mar 13', temp: 21.8, humidity: 58, noise: 27.5, comfort: 94, noiseSpikes: 2 },
  { day: 'Thu', date: 'Mar 14', temp: 24.2, humidity: 62, noise: 31.0, comfort: 85, noiseSpikes: 11 },
  { day: 'Fri', date: 'Mar 15', temp: 22.9, humidity: 56, noise: 28.8, comfort: 90, noiseSpikes: 5 },
  { day: 'Sat', date: 'Mar 16', temp: 23.5, humidity: 59, noise: 30.2, comfort: 87, noiseSpikes: 8 },
  { day: 'Sun', date: 'Mar 17', temp: 21.5, humidity: 55, noise: 28.0, comfort: 92, noiseSpikes: 3 },
];

// Correlation data: noise vs motion events
export const correlationData = Array.from({ length: 80 }, () => {
  const noise = rand(24, 75);
  const motionProb = noise > 55 ? 0.8 : noise > 45 ? 0.4 : 0.1;
  const motionEvents = Math.floor(rand(0, motionProb * 10));
  const hour = randInt(0, 23);
  return {
    noise: parseFloat(noise.toFixed(1)),
    motion: motionEvents,
    hour,
    timeOfDay: hour >= 21 || hour < 6 ? 'night' : hour >= 6 && hour < 12 ? 'morning' : 'afternoon',
  };
});

// Noise frequency by hour (9PM–5AM)
export const noiseByHour = [
  { hour: '9PM', low: 12, medium: 3, high: 0 },
  { hour: '10PM', low: 8, medium: 5, high: 2 },
  { hour: '11PM', low: 6, medium: 4, high: 3 },
  { hour: '12AM', low: 10, medium: 2, high: 1 },
  { hour: '1AM', low: 14, medium: 1, high: 0 },
  { hour: '2AM', low: 9, medium: 3, high: 1 },
  { hour: '3AM', low: 11, medium: 2, high: 0 },
  { hour: '4AM', low: 7, medium: 4, high: 1 },
  { hour: '5AM', low: 5, medium: 6, high: 2 },
];

// Current live readings (latest)
export const currentReadings = {
  temp: 21.5,
  humidity: 55,
  noise: 28,
  light: 3,
  comfort: 92,
  status: 'safe',
  babyStatus: 'Deeply Resting',
  lastUpdated: new Date().toISOString(),
};

// Alert history (47 records)
const alertTypes = [
  { type: 'Noise', sensor: 'Sound', icon: 'volume', unit: 'dB' },
  { type: 'Temperature', sensor: 'DHT11', icon: 'thermometer', unit: '°C' },
  { type: 'Humidity', sensor: 'DHT11', icon: 'droplets', unit: '%' },
  { type: 'Light', sensor: 'LDR', icon: 'sun', unit: 'lux' },
  { type: 'Motion', sensor: 'PIR', icon: 'activity', unit: 'events' },
];

const severityLevels = [
  { level: 'High', color: 'danger' },
  { level: 'Medium', color: 'warning' },
  { level: 'Low', color: 'safe' },
];

const recommendations = {
  Noise: ['Reduce nearby noise sources', 'Check for street traffic', 'Use white noise machine', 'Close windows', 'Move baby monitor further away'],
  Temperature: ['Open window slightly', 'Adjust thermostat', 'Check heating vent', 'Add or remove a blanket', 'Ensure AC is functioning'],
  Humidity: ['Use humidifier', 'Reduce humidifier output', 'Ventilate the room', 'Check for leaks', 'Monitor weather forecast'],
  Light: ['Dim the lights', 'Use blackout curtains', 'Check for light leaks', 'Adjust nightlight', 'Turn off hallway light'],
  Motion: ['Check on baby directly', 'Review camera feed', 'Check for discomfort', 'Ensure airflow is adequate', 'Address possible sound source'],
};

const causes = {
  Noise: ['Street traffic spike', 'Household appliance', 'TV in adjacent room', 'Dog barking outside', 'Door slam detected'],
  Temperature: ['HVAC cycle ended', 'Window left open', 'Morning sun heating room', 'Radiator fluctuation', 'Body heat accumulation'],
  Humidity: ['Post-bath steam', 'Weather change detected', 'AC dehumidification stopped', 'Door opened to humid area', 'Cooking vapors detected'],
  Light: ['Hallway light turned on', 'Morning light leak', 'Phone screen detected', 'Car headlights through window', 'Nightlight malfunction'],
  Motion: ['Baby repositioned', 'Startle reflex detected', 'Caregiver entered room', 'Small movement during REM', 'Feeding time movement'],
};

const generateAlertHistory = () => {
  const alerts = [];
  const now = new Date('2026-03-17T23:50:00');

  const presetAlerts = [
    { minutesAgo: 8, type: 'Noise', value: '68 dB', rawVal: 68, severity: 'High', duration: '12 sec', action: 'Reduce noise' },
    { minutesAgo: 95, type: 'Temperature', value: '32°C', rawVal: 32, severity: 'Medium', duration: '8 min', action: 'Ventilate room' },
    { minutesAgo: 162, type: 'Noise', value: '61 dB', rawVal: 61, severity: 'High', duration: '23 sec', action: 'Reduce nearby noise' },
    { minutesAgo: 245, type: 'Humidity', value: '72%', rawVal: 72, severity: 'Medium', duration: '15 min', action: 'Reduce humidifier' },
    { minutesAgo: 380, type: 'Light', value: '18 lux', rawVal: 18, severity: 'Low', duration: '2 min', action: 'Dim hallway light' },
    { minutesAgo: 410, type: 'Motion', value: '3 events', rawVal: 3, severity: 'Low', duration: '4 min', action: 'Monitor baby' },
    { minutesAgo: 520, type: 'Temperature', value: '27.8°C', rawVal: 27.8, severity: 'Medium', duration: '5 min', action: 'Adjust thermostat' },
  ];

  presetAlerts.forEach((a, idx) => {
    const ts = new Date(now.getTime() - a.minutesAgo * 60000);
    const alertType = alertTypes.find(t => t.type === a.type);
    const sevInfo = severityLevels.find(s => s.level === a.severity);
    const causeList = causes[a.type];
    const recList = recommendations[a.type];
    alerts.push({
      id: idx + 1,
      time: ts.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      date: ts.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      ts: ts.toISOString(),
      type: a.type,
      sensor: alertType.sensor,
      value: a.value,
      rawVal: a.rawVal,
      duration: a.duration,
      severity: a.severity,
      severityColor: sevInfo.color,
      action: a.action,
      cause: causeList[idx % causeList.length],
      recommendation: recList[idx % recList.length],
      resolved: Math.random() > 0.3,
    });
  });

  // Generate remaining 40 alerts
  for (let i = 7; i < 47; i++) {
    const alertType = alertTypes[i % alertTypes.length];
    const sev = severityLevels[Math.floor(Math.random() * 3)];
    const daysAgo = Math.floor(i / 10);
    const hoursAgo = (i % 10) * 2 + Math.floor(Math.random() * 2);
    const ts = new Date(now.getTime() - daysAgo * 86400000 - hoursAgo * 3600000);
    const causeList = causes[alertType.type];
    const recList = recommendations[alertType.type];

    let value, rawVal;
    if (alertType.type === 'Noise') { rawVal = randInt(55, 75); value = `${rawVal} dB`; }
    else if (alertType.type === 'Temperature') { rawVal = parseFloat(rand(27, 34).toFixed(1)); value = `${rawVal}°C`; }
    else if (alertType.type === 'Humidity') { rawVal = randInt(68, 80); value = `${rawVal}%`; }
    else if (alertType.type === 'Light') { rawVal = randInt(16, 30); value = `${rawVal} lux`; }
    else { rawVal = randInt(2, 8); value = `${rawVal} events`; }

    alerts.push({
      id: i + 1,
      time: ts.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      date: ts.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      ts: ts.toISOString(),
      type: alertType.type,
      sensor: alertType.sensor,
      value,
      rawVal,
      duration: `${randInt(5, 20)} ${Math.random() > 0.5 ? 'sec' : 'min'}`,
      severity: sev.level,
      severityColor: sev.color,
      action: recList[i % recList.length],
      cause: causeList[i % causeList.length],
      recommendation: recList[(i + 1) % recList.length],
      resolved: Math.random() > 0.2,
    });
  }

  return alerts.sort((a, b) => new Date(b.ts) - new Date(a.ts));
};

export const alertHistory = generateAlertHistory();

// Tonight's readings (9PM onwards), 5-min interval
export const tonightData = (() => {
  const start = new Date('2026-03-17T21:00:00');
  const end = new Date('2026-03-17T23:50:00');
  const data = [];
  let temp = 23.5;
  let humidity = 56.0;
  let noise = 27.0;

  for (let ts = new Date(start); ts <= end; ts = new Date(ts.getTime() + 5 * 60000)) {
    temp += rand(-0.1, 0.1);
    temp = clamp(temp, 21.5, 25.5);
    humidity += rand(-0.2, 0.2);
    humidity = clamp(humidity, 52, 62);
    noise = rand(24, 32);
    if (Math.random() < 0.04) noise = rand(55, 70);

    data.push({
      time: ts.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      temp: parseFloat(temp.toFixed(1)),
      humidity: parseFloat(humidity.toFixed(1)),
      noise: parseFloat(noise.toFixed(1)),
      isSpike: noise > 50,
    });
  }
  return data;
})();

// Timeline events
export const timelineEvents = [
  { time: '9:00 PM', type: 'sleep-start', icon: 'moon', label: 'Baby put to sleep', color: '#6C63FF', dot: '#6C63FF' },
  { time: '10:15 PM', type: 'noise', icon: 'volume2', label: 'Noise Spike (63 dB)', color: '#FF6B6B', dot: '#FF6B6B' },
  { time: '10:17 PM', type: 'motion', icon: 'activity', label: 'Motion Detected', color: '#4ECDC4', dot: '#4ECDC4' },
  { time: '11:42 PM', type: 'noise', icon: 'volume2', label: 'Noise Spike (68 dB)', color: '#FF6B6B', dot: '#FFB347' },
  { time: '12:30 AM', type: 'system', icon: 'info', label: 'System Self-Check', color: '#6C63FF', dot: '#6C63FF' },
  { time: '1:15 AM', type: 'noise', icon: 'volume2', label: 'Noise Spike (61 dB)', color: '#FFB347', dot: '#FFB347' },
  { time: '1:17 AM', type: 'motion', icon: 'activity', label: 'Motion Detected', color: '#4ECDC4', dot: '#4ECDC4' },
  { time: '3:30 AM', type: 'system', icon: 'info', label: 'System Self-Check', color: '#6C63FF', dot: '#6C63FF' },
];

// Disturbance log (tonight)
export const disturbances = [
  { time: '10:15 PM', event: 'Noise Spike', detail: '63 dB for 15 seconds', duration: '15s', type: 'noise' },
  { time: '11:42 PM', event: 'Noise Spike', detail: '68 dB for 12 seconds', duration: '12s', type: 'noise' },
  { time: '1:15 AM', event: 'Loud Noise', detail: '61 dB for 23 seconds', duration: '23s', type: 'noise' },
];

// Sensor device status
export const deviceStatus = [
  { id: 1, name: 'DHT11', label: 'Temperature & Humidity', status: 'online', lastSeen: '2 seconds ago', signal: 4, uptime: 99.2, battery: null, icon: 'thermometer' },
  { id: 2, name: 'Sound Sensor', label: 'Noise Level', status: 'online', lastSeen: '2 seconds ago', signal: 4, uptime: 97.8, battery: null, icon: 'volume2' },
  { id: 3, name: 'LDR Sensor', label: 'Light Level', status: 'online', lastSeen: '3 seconds ago', signal: 3, uptime: 98.5, battery: null, icon: 'sun' },
  { id: 4, name: 'PIR Sensor', label: 'Motion Detection', status: 'degraded', lastSeen: '12 seconds ago', signal: 2, uptime: 89.1, battery: null, icon: 'activity' },
];

// Default thresholds
export const defaultThresholds = {
  temperature: { min: 18, max: 30, safeMin: 20, safeMax: 26, duration: 30 },
  humidity: { min: 30, max: 80, safeMin: 40, safeMax: 60, duration: 60 },
  noise: { threshold: 55, duration: 10 },
  light: { threshold: 15, duration: 5, nightOnly: true, nightStart: '21:00', nightEnd: '06:00' },
};

// Smart insights
export const smartInsights = [
  'Noise spike detected at 1:15 AM — Street traffic',
  'Room temperature trending upward — Consider ventilating',
  'Dim lights before 9 PM for better sleep onset',
  'Reduce noise sources after 10 PM',
  'Humidity is within safe range — Good',
  'Baby has been sleeping for 2h 50m without disturbance',
];
