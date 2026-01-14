import { recentAlerts } from "@/lib/dummyData";
import { AlertTriangle, AlertCircle, Info, Bell } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const Alerts = () => {
  const getAlertIcon = (level: string) => {
    switch (level) {
      case "critical":
        return <AlertTriangle className="h-5 w-5 text-destructive" />;
      case "warning":
        return <AlertCircle className="h-5 w-5 text-yellow-500" />;
      case "info":
        return <Info className="h-5 w-5 text-blue-500" />;
      default:
        return <Bell className="h-5 w-5" />;
    }
  };

  const getAlertColor = (level: string) => {
    switch (level) {
      case "critical":
        return "destructive";
      case "warning":
        return "default";
      case "info":
        return "secondary";
      default:
        return "outline";
    }
  };

  return (
    <div className="container mx-auto px-4 pb-8">
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-2">
          <AlertTriangle className="h-6 w-6 text-primary" />
          <h1 className="text-3xl font-bold text-foreground">Alerts & Notifications</h1>
        </div>
        <p className="text-muted-foreground">Track air quality alerts and warnings</p>
      </div>

      {/* Current Active Alert Banner */}
      <div className="glass-card p-6 rounded-xl mb-6 border-l-4 border-destructive bg-gradient-to-r from-destructive/10 to-transparent">
        <div className="flex items-start gap-4">
          <div className="p-2 rounded-lg bg-destructive/20">
            <AlertTriangle className="h-6 w-6 text-destructive" />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-semibold mb-1">Active Warning</h3>
            <p className="text-sm text-muted-foreground mb-2">
              Air quality has deteriorated in Industrial Area. PM2.5 levels are above safe thresholds.
            </p>
            <div className="flex flex-wrap gap-2">
              <Badge variant="destructive">High Priority</Badge>
              <Badge variant="outline">Industrial Area</Badge>
              <Badge variant="outline">PM2.5 Exceeded</Badge>
            </div>
          </div>
          <span className="text-xs text-muted-foreground">Just now</span>
        </div>
      </div>

      {/* Alert History */}
      <div className="glass-card p-6 rounded-xl">
        <h2 className="text-xl font-semibold mb-4">Recent Alerts</h2>
        <div className="space-y-4">
          {recentAlerts.map((alert) => (
            <div
              key={alert.id}
              className="flex items-start gap-4 p-4 rounded-lg hover:bg-muted/50 transition-colors"
            >
              <div className="p-2 rounded-lg bg-muted">
                {getAlertIcon(alert.level)}
              </div>
              <div className="flex-1">
                <div className="flex items-start justify-between mb-1">
                  <h3 className="font-semibold">{alert.message}</h3>
                  <Badge variant={getAlertColor(alert.level) as any}>
                    {alert.level.toUpperCase()}
                  </Badge>
                </div>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <span>{alert.location}</span>
                  <span>•</span>
                  <span>{alert.timestamp}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Alert Settings */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
        <div className="glass-card p-6 rounded-xl">
          <h3 className="text-lg font-semibold mb-4">Notification Settings</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm">Email Notifications</span>
              <div className="w-10 h-6 bg-primary rounded-full relative">
                <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full" />
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">Push Notifications</span>
              <div className="w-10 h-6 bg-primary rounded-full relative">
                <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full" />
              </div>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">SMS Alerts</span>
              <div className="w-10 h-6 bg-muted rounded-full relative">
                <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full" />
              </div>
            </div>
          </div>
        </div>

        <div className="glass-card p-6 rounded-xl">
          <h3 className="text-lg font-semibold mb-4">Alert Thresholds</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm">AQI Warning Level</span>
              <Badge variant="outline">100</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">PM2.5 Threshold</span>
              <Badge variant="outline">35 µg/m³</Badge>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">Alert Frequency</span>
              <Badge variant="outline">Every 30 min</Badge>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Alerts;
