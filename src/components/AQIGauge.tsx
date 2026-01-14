import { useEffect, useState } from "react";

interface AQIGaugeProps {
  value: number;
  status: "good" | "moderate" | "unhealthy" | "poor";
}

const AQIGauge = ({ value, status }: AQIGaugeProps) => {
  const [animatedValue, setAnimatedValue] = useState(0);

  useEffect(() => {
    const timeout = setTimeout(() => setAnimatedValue(value), 100);
    return () => clearTimeout(timeout);
  }, [value]);

  const getStatusText = () => {
    switch (status) {
      case "good":
        return "Good";
      case "moderate":
        return "Moderate";
      case "unhealthy":
        return "Unhealthy";
      case "poor":
        return "Poor";
      default:
        return "Unknown";
    }
  };

  const getRotation = () => {
    const percentage = Math.min(value / 300, 1);
    return percentage * 180 - 90;
  };

  const getStatusColor = () => {
    switch (status) {
      case "good":
        return "var(--aqi-good)";
      case "moderate":
        return "var(--aqi-moderate)";
      case "unhealthy":
        return "var(--aqi-unhealthy)";
      case "poor":
        return "var(--aqi-poor)";
      default:
        return "var(--muted)";
    }
  };

  return (
    <div className="glass-card p-8 rounded-2xl">
      <div className="relative w-64 h-64 mx-auto">
        {/* Background arc */}
        <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 100 100">
          <circle
            cx="50"
            cy="50"
            r="40"
            fill="none"
            stroke="hsl(var(--muted))"
            strokeWidth="8"
            strokeDasharray="126 252"
            opacity="0.2"
          />
          {/* Animated arc */}
          <circle
            cx="50"
            cy="50"
            r="40"
            fill="none"
            stroke={`hsl(${getStatusColor()})`}
            strokeWidth="8"
            strokeDasharray={`${(animatedValue / 300) * 126} 252`}
            strokeLinecap="round"
            className="transition-all duration-1000 ease-out"
          />
        </svg>

        {/* Center content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <div className="text-6xl font-bold mb-2" style={{ color: `hsl(${getStatusColor()})` }}>
            {Math.round(animatedValue)}
          </div>
          <div className="text-sm text-muted-foreground mb-1">AQI Index</div>
          <div
            className="text-lg font-semibold px-4 py-1 rounded-full"
            style={{
              backgroundColor: `hsl(${getStatusColor()} / 0.2)`,
              color: `hsl(${getStatusColor()})`,
            }}
          >
            {getStatusText()}
          </div>
        </div>

        {/* Needle indicator */}
        <div
          className="absolute top-1/2 left-1/2 w-1 h-20 origin-bottom transition-transform duration-1000 ease-out"
          style={{
            transform: `translate(-50%, -100%) rotate(${getRotation()}deg)`,
            background: `linear-gradient(to bottom, hsl(${getStatusColor()}), transparent)`,
          }}
        >
          <div
            className="w-3 h-3 rounded-full -ml-1"
            style={{ backgroundColor: `hsl(${getStatusColor()})` }}
          />
        </div>
      </div>

      <div className="mt-6 text-center">
        <p className="text-sm text-muted-foreground">
          Last updated: {new Date().toLocaleTimeString()}
        </p>
      </div>
    </div>
  );
};

export default AQIGauge;
