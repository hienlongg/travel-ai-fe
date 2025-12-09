import { useEffect, useRef, useState } from 'react';
import maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import { type SuggestedLocation } from '../../../types/location';
import { openMapVNConfig, getStyleUrl, type MapStyle } from '../../../config/openMapVNConfig';
import StyleSwitcher from '../Common/StyleSwitcher';

type MapViewProps = {
  locations?: SuggestedLocation[] | any[];
};

// Helper: chỉ giữ những location có lat/lng hợp lệ
function normalizeLocations(raw: any[] = []): SuggestedLocation[] {
  console.log('🗺️ Raw locations received:', raw.length, raw);

  const filtered = raw.filter((loc, index) => {
    const lat = (loc as any).lat;
    const lng = (loc as any).lng;

    // Strict validation
    const isValid = (
      typeof lat === 'number' &&
      typeof lng === 'number' &&
      !Number.isNaN(lat) &&
      !Number.isNaN(lng) &&
      Number.isFinite(lat) &&
      Number.isFinite(lng) &&
      lat >= -90 && lat <= 90 &&
      lng >= -180 && lng <= 180
    );

    if (!isValid) {
      console.warn(`⚠️ Invalid location at index ${index}:`, {
        name: loc.name,
        lat,
        lng,
        isLatNumber: typeof lat === 'number',
        isLngNumber: typeof lng === 'number',
        isLatNaN: Number.isNaN(lat),
        isLngNaN: Number.isNaN(lng),
      });
    }

    return isValid;
  });

  console.log(`✅ Valid locations: ${filtered.length}/${raw.length}`);
  return filtered;
}

export default function MapView({ locations = [] }: MapViewProps) {
  const mapContainer = useRef<HTMLDivElement>(null);
  const map = useRef<maplibregl.Map | null>(null);
  const markersRef = useRef<maplibregl.Marker[]>([]);
  const [mapStyle, setMapStyle] = useState<MapStyle>(openMapVNConfig.defaultStyle);

  const validLocations = normalizeLocations(locations);

  // Initialize map
  useEffect(() => {
    if (!mapContainer.current || map.current) return;

    if (!openMapVNConfig.apiKey) {
      console.error('VietMap API key not found');
      return;
    }

    map.current = new maplibregl.Map({
      container: mapContainer.current,
      style: getStyleUrl(mapStyle),
      center: openMapVNConfig.defaultCenter,
      zoom: openMapVNConfig.defaultZoom,
    });

    // Add navigation controls
    map.current.addControl(new maplibregl.NavigationControl(), 'top-right');

    return () => {
      map.current?.remove();
      map.current = null;
    };
  }, []);

  // Update map style
  useEffect(() => {
    if (map.current && openMapVNConfig.apiKey) {
      map.current.setStyle(getStyleUrl(mapStyle));
    }
  }, [mapStyle]);

  // Update markers when locations change
  useEffect(() => {
    if (!map.current) return;

    // Remove old markers
    markersRef.current.forEach(marker => marker.remove());
    markersRef.current = [];

    // Add new markers with hover popup
    validLocations.forEach((loc, index) => {
      try {
        const popup = new maplibregl.Popup({
          offset: 25,
          closeButton: false,
          closeOnClick: false,
        }).setHTML(`
          <div class="p-2">
            <div class="font-semibold text-sm text-gray-900">${loc.name}</div>
            ${loc.address ? `<div class="text-xs text-gray-600 mt-1">${loc.address}</div>` : ''}
          </div>
        `);

        const marker = new maplibregl.Marker({ color: '#3B82F6' })
          .setLngLat([loc.lng, loc.lat])
          .addTo(map.current!);

        // Get marker element for hover events
        const markerElement = marker.getElement();

        // Show popup on hover
        markerElement.addEventListener('mouseenter', () => {
          popup.setLngLat([loc.lng, loc.lat]).addTo(map.current!);
        });

        // Hide popup on mouse leave
        markerElement.addEventListener('mouseleave', () => {
          popup.remove();
        });

        markersRef.current.push(marker);
      } catch (error) {
        console.error(`❌ Failed to create marker for location ${index}:`, {
          name: loc.name,
          lat: loc.lat,
          lng: loc.lng,
          error: error instanceof Error ? error.message : error,
        });
      }
    });

    // Auto-fit bounds with better zoom control
    if (validLocations.length > 0) {
      try {
        if (validLocations.length === 1) {
          // Single location: center and zoom to level 14
          map.current.flyTo({
            center: [validLocations[0].lng, validLocations[0].lat],
            zoom: 14,
            duration: 1000,
          });
        } else {
          // Multiple locations: fit bounds with padding
          const bounds = new maplibregl.LngLatBounds();
          validLocations.forEach((loc) => {
            bounds.extend([loc.lng, loc.lat]);
          });

          map.current.fitBounds(bounds, {
            padding: 80,
            maxZoom: 15, // Prevent zooming in too much
            duration: 1000,
          });
        }
      } catch (error) {
        console.error('❌ Failed to fit bounds:', error);
      }
    }
  }, [validLocations]);

  const handleStyleChange = (newStyle: MapStyle) => {
    setMapStyle(newStyle);
  };

  if (!openMapVNConfig.apiKey) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-gray-100">
        <div className="text-center p-6">
          <p className="text-red-600 font-semibold mb-2">⚠️ Thiếu OpenMapVN API Key</p>
          <p className="text-sm text-gray-600">Vui lòng thêm VITE_OPENMAPVN_API_KEY vào .env.local</p>
          <p className="text-xs text-gray-500 mt-2">Lấy API key tại: openmapvn.org</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full relative">
      <div ref={mapContainer} className="w-full h-full" />
      <StyleSwitcher onStyleChange={handleStyleChange} initialStyle="streets" />
    </div>
  );
}
