import { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Tooltip, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { type SuggestedLocation } from '../../../types/location';

// Fix Leaflet default icon issue
import iconMarker from 'leaflet/dist/images/marker-icon.png';
import iconRetina from 'leaflet/dist/images/marker-icon-2x.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

const DefaultIcon = L.icon({
  iconUrl: iconMarker,
  iconRetinaUrl: iconRetina,
  shadowUrl: iconShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  shadowSize: [41, 41],
});
L.Marker.prototype.options.icon = DefaultIcon;

type MapViewProps = {
  locations?: SuggestedLocation[] | any[];
};

// Helper: chỉ giữ những location có lat/lng hợp lệ
function normalizeLocations(raw: any[] = []): SuggestedLocation[] {
  return raw.filter((loc) => {
    const lat = (loc as any).lat;
    const lng = (loc as any).lng;
    return (
      typeof lat === 'number' &&
      typeof lng === 'number' &&
      !Number.isNaN(lat) &&
      !Number.isNaN(lng)
    );
  });
}

// Helper component: Auto-zoom to fit all markers
function MapUpdater({ locations }: { locations: SuggestedLocation[] }) {
  const map = useMap();

  useEffect(() => {
    if (locations.length > 0) {
      const bounds = L.latLngBounds(
        locations.map((loc) => [loc.lat, loc.lng] as [number, number])
      );
      map.fitBounds(bounds, { padding: [50, 50] });
    }
  }, [locations, map]);

  return null;
}

export default function MapView({ locations = [] }: MapViewProps) {
  const validLocations = normalizeLocations(locations);

  // Default center: Vietnam overview
  const defaultCenter: [number, number] = [16.0, 106.0];
  const defaultZoom = 6;

  // If locations provided, center on first location with closer zoom
  const center =
    validLocations.length > 0
      ? ([validLocations[0].lat, validLocations[0].lng] as [number, number])
      : defaultCenter;

  const zoom = validLocations.length > 0 ? 13 : defaultZoom;

  return (
    <div className="w-full h-full relative">
      {/* Custom tooltip styles */}
      <style>
        {`
          .leaflet-tooltip {
            background-color: rgba(0, 0, 0, 0.85) !important;
            border: none !important;
            border-radius: 8px !important;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15) !important;
            padding: 8px 12px !important;
            color: white !important;
          }
          .leaflet-tooltip-top:before {
            border-top-color: rgba(0, 0, 0, 0.85) !important;
          }
        `}
      </style>

      <MapContainer
        center={center}
        zoom={zoom}
        style={{ height: '100%', width: '100%' }}
        scrollWheelZoom={true}
      >
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

        {validLocations.map((loc, idx) => (
          <Marker key={idx} position={[loc.lat, loc.lng]}>
            <Tooltip direction="top" offset={[0, -40]} opacity={0.9} permanent={false}>
              <div className="text-sm">
                <div className="font-semibold">{loc.name}</div>
                <div className="text-xs text-gray-600">{loc.address}</div>
              </div>
            </Tooltip>
          </Marker>
        ))}

        {validLocations.length > 0 && <MapUpdater locations={validLocations} />}
      </MapContainer>
    </div>
  );
}
