import { useState } from "react";
import { Line, LineChart, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { generateHistoricalData } from "@/lib/dummyData";
import { Button } from "@/components/ui/button";
import { BarChart3 } from "lucide-react";

const pollutantOptions = ["PM2.5", "PM10", "CO₂", "NO₂", "SO₂", "O₃"];

const Trends = () => {
  const [selectedPollutant, setSelectedPollutant] = useState("PM2.5");
  const [timeRange, setTimeRange] = useState("24h");

  const data = generateHistoricalData(selectedPollutant);

  return (
    <div className="container mx-auto px-4 pb-8">
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-2">
          <BarChart3 className="h-6 w-6 text-primary" />
          <h1 className="text-3xl font-bold text-foreground">Trends & Analytics</h1>
        </div>
        <p className="text-muted-foreground">Historical air quality data and trends</p>
      </div>

      {/* Filters */}
      <div className="glass-card p-6 rounded-xl mb-6">
        <div className="flex flex-col md:flex-row gap-4 items-start md:items-center justify-between">
          <div>
            <label className="text-sm font-medium mb-2 block">Select Pollutant</label>
            <div className="flex flex-wrap gap-2">
              {pollutantOptions.map((pollutant) => (
                <Button
                  key={pollutant}
                  variant={selectedPollutant === pollutant ? "default" : "outline"}
                  onClick={() => setSelectedPollutant(pollutant)}
                  className={selectedPollutant === pollutant ? "gradient-primary text-white" : ""}
                >
                  {pollutant}
                </Button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-sm font-medium mb-2 block">Time Range</label>
            <div className="flex gap-2">
              {["24h", "7d", "30d"].map((range) => (
                <Button
                  key={range}
                  variant={timeRange === range ? "default" : "outline"}
                  onClick={() => setTimeRange(range)}
                  className={timeRange === range ? "gradient-primary text-white" : ""}
                >
                  {range}
                </Button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Main Chart */}
      <div className="glass-card p-6 rounded-xl mb-6">
        <h2 className="text-xl font-semibold mb-4">{selectedPollutant} Levels Over Time</h2>
        <div className="h-96">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="time" stroke="hsl(var(--muted-foreground))" />
              <YAxis stroke="hsl(var(--muted-foreground))" />
              <Tooltip
                contentStyle={{
                  backgroundColor: "hsl(var(--card))",
                  border: "1px solid hsl(var(--border))",
                  borderRadius: "8px",
                }}
              />
              <Legend />
              <Line
                type="monotone"
                dataKey="value"
                stroke="hsl(var(--primary))"
                strokeWidth={3}
                dot={{ fill: "hsl(var(--primary))", r: 4 }}
                activeDot={{ r: 6 }}
                name={selectedPollutant}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="glass-card p-6 rounded-xl">
          <p className="text-sm text-muted-foreground mb-1">Average</p>
          <p className="text-2xl font-bold text-primary">
            {Math.round(data.reduce((a, b) => a + b.value, 0) / data.length)}
          </p>
        </div>
        <div className="glass-card p-6 rounded-xl">
          <p className="text-sm text-muted-foreground mb-1">Minimum</p>
          <p className="text-2xl font-bold text-secondary">
            {Math.round(Math.min(...data.map((d) => d.value)))}
          </p>
        </div>
        <div className="glass-card p-6 rounded-xl">
          <p className="text-sm text-muted-foreground mb-1">Maximum</p>
          <p className="text-2xl font-bold text-destructive">
            {Math.round(Math.max(...data.map((d) => d.value)))}
          </p>
        </div>
        <div className="glass-card p-6 rounded-xl">
          <p className="text-sm text-muted-foreground mb-1">Trend</p>
          <p className="text-2xl font-bold text-accent">
            {data[data.length - 1].value > data[0].value ? "↑" : "↓"}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Trends;
