import { useEffect, useRef } from "react";
import { sensorLocations, getStatusColor } from "@/lib/dummyData";
import { MapPin } from "lucide-react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

const MapView = () => {
  const mapRef = useRef<L.Map | null>(null);
  const mapContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    // Initialize map
    const map = L.map(mapContainerRef.current).setView([28.6139, 77.2090], 11);

    // Add tile layer
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    }).addTo(map);

    // Add markers and circles for each sensor location
    sensorLocations.forEach((location) => {
      // Add circle
      L.circle([location.lat, location.lng], {
        color: getStatusColor(location.status),
        fillColor: getStatusColor(location.status),
        fillOpacity: 0.3,
        radius: 500,
        weight: 2,
      }).addTo(map);

      // Add marker with popup
      const marker = L.marker([location.lat, location.lng]).addTo(map);
      
      marker.bindPopup(`
        <div style="padding: 8px; min-width: 200px;">
          <h3 style="font-weight: 600; font-size: 1.125rem; margin-bottom: 8px;">${location.name}</h3>
          <div style="display: flex; flex-direction: column; gap: 4px;">
            <p style="font-size: 0.875rem;">
              <span style="font-weight: 500;">AQI:</span>
              <span style="font-weight: 700; color: ${getStatusColor(location.status)};">
                ${location.aqi}
              </span>
            </p>
            <p style="font-size: 0.875rem;">
              <span style="font-weight: 500;">Status:</span>
              <span style="font-weight: 600; text-transform: capitalize; color: ${getStatusColor(location.status)};">
                ${location.status}
              </span>
            </p>
            <p style="font-size: 0.75rem; color: #666; margin-top: 8px;">
              Last updated: ${new Date().toLocaleTimeString()}
            </p>
          </div>
        </div>
      `);
    });

    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, []);

  return (
    <div className="container mx-auto px-4 pb-8">
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-2">
          <MapPin className="h-6 w-6 text-primary" />
          <h1 className="text-3xl font-bold text-foreground">Sensor Locations</h1>
        </div>
        <p className="text-muted-foreground">Monitor air quality across different locations</p>
      </div>

      <div className="glass-card p-4 rounded-xl overflow-hidden">
        <div ref={mapContainerRef} className="h-[600px] rounded-lg overflow-hidden z-0" />
      </div>

      {/* Location Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
        {sensorLocations.map((location) => (
          <div key={location.id} className="glass-card p-4 rounded-xl">
            <div className="flex items-start justify-between mb-2">
              <div>
                <h3 className="font-semibold">{location.name}</h3>
                <p className="text-xs text-muted-foreground">
                  {location.lat.toFixed(4)}, {location.lng.toFixed(4)}
                </p>
              </div>
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center"
                style={{ backgroundColor: `${getStatusColor(location.status)}30` }}
              >
                <span
                  className="text-lg font-bold"
                  style={{ color: getStatusColor(location.status) }}
                >
                  {location.aqi}
                </span>
              </div>
            </div>
            <div
              className="text-xs font-medium px-2 py-1 rounded-full inline-block capitalize"
              style={{
                backgroundColor: `${getStatusColor(location.status)}20`,
                color: getStatusColor(location.status),
              }}
            >
              {location.status}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MapView;
