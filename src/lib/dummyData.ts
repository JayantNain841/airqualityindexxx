export interface PollutantData {
  name: string;
  value: number;
  unit: string;
  status: "good" | "moderate" | "unhealthy" | "poor";
  sparklineData: number[];
}

export interface SensorLocation {
  id: string;
  name: string;
  lat: number;
  lng: number;
  aqi: number;
  status: "good" | "moderate" | "unhealthy" | "poor";
}

export interface Alert {
  id: string;
  message: string;
  level: "info" | "warning" | "critical";
  timestamp: string;
  location: string;
}

// Generate realistic sparkline data (last 12 hours)
const generateSparkline = (base: number, variance: number = 10) => {
  return Array.from({ length: 24 }, () => 
    Math.max(0, base + (Math.random() - 0.5) * variance)
  );
};

export const currentPollutants: PollutantData[] = [
  {
    name: "PM2.5",
    value: 35,
    unit: "µg/m³",
    status: "moderate",
    sparklineData: generateSparkline(35, 15),
  },
  {
    name: "PM10",
    value: 58,
    unit: "µg/m³",
    status: "moderate",
    sparklineData: generateSparkline(58, 20),
  },
  {
    name: "CO₂",
    value: 420,
    unit: "ppm",
    status: "good",
    sparklineData: generateSparkline(420, 30),
  },
  {
    name: "NO₂",
    value: 42,
    unit: "µg/m³",
    status: "good",
    sparklineData: generateSparkline(42, 10),
  },
  {
    name: "SO₂",
    value: 15,
    unit: "µg/m³",
    status: "good",
    sparklineData: generateSparkline(15, 5),
  },
  {
    name: "O₃",
    value: 68,
    unit: "µg/m³",
    status: "moderate",
    sparklineData: generateSparkline(68, 15),
  },
  {
    name: "Humidity",
    value: 65,
    unit: "%",
    status: "good",
    sparklineData: generateSparkline(65, 10),
  },
  {
    name: "Temperature",
    value: 24,
    unit: "°C",
    status: "good",
    sparklineData: generateSparkline(24, 3),
  },
];

export const sensorLocations: SensorLocation[] = [
  { id: "1", name: "Connaught Place", lat: 28.6315, lng: 77.2167, aqi: 165, status: "unhealthy" },
  { id: "2", name: "Lodhi Garden", lat: 28.5933, lng: 77.2197, aqi: 142, status: "unhealthy" },
  { id: "3", name: "Industrial Area Noida", lat: 28.5355, lng: 77.3910, aqi: 210, status: "poor" },
  { id: "4", name: "Gurgaon Sector 29", lat: 28.4595, lng: 77.0266, aqi: 135, status: "unhealthy" },
  { id: "5", name: "IGI Airport", lat: 28.5562, lng: 77.1000, aqi: 155, status: "unhealthy" },
];

export const recentAlerts: Alert[] = [
  {
    id: "1",
    message: "PM2.5 levels exceeded safe threshold",
    level: "warning",
    timestamp: "2 hours ago",
    location: "Industrial Area",
  },
  {
    id: "2",
    message: "Poor air quality detected",
    level: "critical",
    timestamp: "5 hours ago",
    location: "Port District",
  },
  {
    id: "3",
    message: "Ozone levels rising",
    level: "info",
    timestamp: "1 day ago",
    location: "Downtown Station",
  },
];

// Generate historical data for charts (24 hours)
export const generateHistoricalData = (pollutant: string) => {
  const hours = 24;
  const baseValues: Record<string, number> = {
    "PM2.5": 35,
    "PM10": 58,
    "CO₂": 420,
    "NO₂": 42,
    "SO₂": 15,
    "O₃": 68,
  };

  const base = baseValues[pollutant] || 50;
  
  return Array.from({ length: hours }, (_, i) => ({
    time: `${i}:00`,
    value: Math.max(0, base + (Math.random() - 0.5) * (base * 0.4)),
  }));
};

export const getAQIStatus = (aqi: number): "good" | "moderate" | "unhealthy" | "poor" => {
  if (aqi <= 50) return "good";
  if (aqi <= 100) return "moderate";
  if (aqi <= 150) return "unhealthy";
  return "poor";
};

export const getStatusColor = (status: string) => {
  switch (status) {
    case "good":
      return "hsl(var(--aqi-good))";
    case "moderate":
      return "hsl(var(--aqi-moderate))";
    case "unhealthy":
      return "hsl(var(--aqi-unhealthy))";
    case "poor":
      return "hsl(var(--aqi-poor))";
    default:
      return "hsl(var(--muted))";
  }
};
