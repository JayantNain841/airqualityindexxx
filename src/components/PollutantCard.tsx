import { Line, LineChart, ResponsiveContainer } from "recharts";
import { PollutantData, getStatusColor } from "@/lib/dummyData";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

interface PollutantCardProps {
  pollutant: PollutantData;
}

const PollutantCard = ({ pollutant }: PollutantCardProps) => {
  const sparklineData = pollutant.sparklineData.map((value, index) => ({
    index,
    value,
  }));

  const getTrend = () => {
    const recent = pollutant.sparklineData.slice(-3);
    const avg = recent.reduce((a, b) => a + b, 0) / recent.length;
    const earlier = pollutant.sparklineData.slice(-6, -3);
    const earlierAvg = earlier.reduce((a, b) => a + b, 0) / earlier.length;

    if (avg > earlierAvg * 1.1) return "up";
    if (avg < earlierAvg * 0.9) return "down";
    return "stable";
  };

  const trend = getTrend();
  const statusColor = getStatusColor(pollutant.status);

  return (
    <div className="glass-card p-6 rounded-xl hover:shadow-lg transition-all duration-300 animate-fade-in">
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold text-foreground">{pollutant.name}</h3>
          <div className="flex items-baseline gap-2 mt-1">
            <span className="text-3xl font-bold" style={{ color: statusColor }}>
              {pollutant.value}
            </span>
            <span className="text-sm text-muted-foreground">{pollutant.unit}</span>
          </div>
        </div>
        <div
          className="p-2 rounded-lg"
          style={{ backgroundColor: `${statusColor}20` }}
        >
          {trend === "up" && <TrendingUp className="h-5 w-5" style={{ color: statusColor }} />}
          {trend === "down" && <TrendingDown className="h-5 w-5" style={{ color: statusColor }} />}
          {trend === "stable" && <Minus className="h-5 w-5" style={{ color: statusColor }} />}
        </div>
      </div>

      <div className="h-16 -mx-2">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={sparklineData}>
            <Line
              type="monotone"
              dataKey="value"
              stroke={statusColor}
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-3 flex items-center justify-between">
        <span
          className="text-xs font-medium px-2 py-1 rounded-full"
          style={{
            backgroundColor: `${statusColor}20`,
            color: statusColor,
          }}
        >
          {pollutant.status.toUpperCase()}
        </span>
        <span className="text-xs text-muted-foreground">Last 24h</span>
      </div>
    </div>
  );
};

export default PollutantCard;
