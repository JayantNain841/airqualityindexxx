import { useEffect, useState } from "react";
import AQIGauge from "@/components/AQIGauge";
import PollutantCard from "@/components/PollutantCard";
import { currentPollutants, getAQIStatus } from "@/lib/dummyData";
import { Activity, Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { downloadProjectAsZip } from "@/utils/projectExport";
import { useToast } from "@/hooks/use-toast";

const Dashboard = () => {
  const [currentAQI, setCurrentAQI] = useState(65);
  const { toast } = useToast();

  const handleDownloadProject = async () => {
    try {
      toast({
        title: "Preparing download...",
        description: "Generating project ZIP file",
      });
      await downloadProjectAsZip();
      toast({
        title: "Download started",
        description: "Your project ZIP is being downloaded",
      });
    } catch (error) {
      toast({
        title: "Download failed",
        description: "Unable to generate project ZIP",
        variant: "destructive",
      });
    }
  };

  // Simulate real-time updates
  useEffect(() => {
    // Just use a simulated auto-updating AQI without calling the API
    const updateAQI = () => {
      setCurrentAQI(prev => {
        // Random variation between -5 and +5 for realistic fluctuations
        const randomVariation = Math.floor(Math.random() * 11) - 5;
        const newValue = Math.max(0, Math.min(500, prev + randomVariation));
        console.log(`AQI updated: ${prev} → ${newValue}`);
        return newValue;
      });
    };

    // Update every 5 seconds
    const interval = setInterval(updateAQI, 5000);

    return () => {
      clearInterval(interval);
    };
  }, []);


  return (
    <div className="container mx-auto px-4 pb-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Activity className="h-6 w-6 text-primary animate-pulse" />
              <h1 className="text-3xl font-bold text-foreground">Air Quality Dashboard</h1>
            </div>
            <p className="text-muted-foreground">Real-time environmental monitoring</p>
          </div>
          <Button
            onClick={handleDownloadProject}
            variant="outline"
            className="gap-2"
          >
            <Download className="h-4 w-4" />
            Download Project
          </Button>
        </div>
      </div>

      {/* AQI Gauge */}
      <div className="mb-8 flex justify-center">
        <AQIGauge value={currentAQI} status={getAQIStatus(currentAQI)} />
      </div>

      {/* Pollutants Grid */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-foreground mb-4">Pollutant Levels</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {currentPollutants.map((pollutant, index) => (
            <div
              key={pollutant.name}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <PollutantCard pollutant={pollutant} />
            </div>
          ))}
        </div>
      </div>

      {/* Info Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8">
        <div className="glass-card p-6 rounded-xl">
          <h3 className="text-lg font-semibold mb-2">Health Impact</h3>
          <p className="text-sm text-muted-foreground">
            Air quality is acceptable for most people. Unusually sensitive individuals should consider limiting prolonged outdoor exertion.
          </p>
        </div>
        <div className="glass-card p-6 rounded-xl">
          <h3 className="text-lg font-semibold mb-2">Recommendations</h3>
          <p className="text-sm text-muted-foreground">
            Enjoy your outdoor activities. Keep windows open for fresh air circulation.
          </p>
        </div>
        <div className="glass-card p-6 rounded-xl">
          <h3 className="text-lg font-semibold mb-2">Forecast</h3>
          <p className="text-sm text-muted-foreground">
            Air quality expected to remain moderate throughout the day. Check back for updates.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
