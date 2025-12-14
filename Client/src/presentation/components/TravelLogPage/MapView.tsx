import { useEffect, useRef, useState } from 'react';
import maplibregl from 'maplibre-gl';
import 'maplibre-gl/dist/maplibre-gl.css';
import { type LocationItem } from '../../../types/location';
import { openMapVNConfig, getStyleUrl, type MapStyle } from '../../../config/openMapVNConfig';
import StyleSwitcher from '../Common/StyleSwitcher';

// HELPER: createPopupHTML
// Pure function to create popup HTML (no hooks, no React component)
function createPopupHTML(loc: LocationItem): string {
    const firstImage = loc.imageUrls[0] || '';

    return `
        <div class="w-[240px] font-sans bg-white flex flex-col" style="font-family: system-ui, -apple-system, sans-serif;">
            ${firstImage ? `
                <div class="relative h-36 w-full overflow-hidden bg-gray-100">
                    <img
                        src="${firstImage}"
                        alt="${loc.name}"
                        class="w-full h-full object-cover"
                        style="width: 100%; height: 100%; object-fit: cover;"
                    />
                    ${loc.isFavorite ? `
                        <div class="absolute top-2 right-2">
                            <div class="w-7 h-7 bg-black/40 rounded-full flex items-center justify-center" style="width: 28px; height: 28px; background: rgba(0,0,0,0.4); border-radius: 50%; display: flex; align-items: center; justify-content: center;">
                                <svg class="w-4 h-4 text-red-500" viewBox="0 0 24 24" fill="currentColor" style="width: 16px; height: 16px; color: #ef4444;">
                                    <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                                </svg>
                            </div>
                        </div>
                    ` : ''}
                </div>
            ` : ''}
            <div class="p-3" style="padding: 12px;">
                <div class="flex justify-between items-start" style="display: flex; justify-content: space-between; align-items: flex-start;">
                    <h3 class="font-bold text-gray-900 text-sm" style="font-weight: 700; color: #111827; font-size: 14px; line-height: 1.25; margin-bottom: 4px;">${loc.name}</h3>
                </div>
                <p class="text-xs text-gray-500 mt-1" style="font-size: 12px; color: #6b7280; margin-top: 4px;">${loc.address}</p>
            </div>
        </div>
    `;
}

// Main Component: MapView
type MapViewProps = {
    locations: LocationItem[];
    // Optional: Override center and zoom for single location preview
    center?: [number, number]; // [lng, lat]
    zoom?: number;
    // Optional: Single location mode (no auto-fit bounds)
    singleLocationMode?: boolean;
};

export default function MapView({
    locations,
    center,
    zoom,
    singleLocationMode = false
}: MapViewProps) {
    const mapContainer = useRef<HTMLDivElement>(null);
    const map = useRef<maplibregl.Map | null>(null);
    const markersRef = useRef<maplibregl.Marker[]>([]);
    const [mapStyle, setMapStyle] = useState<MapStyle>(openMapVNConfig.defaultStyle);

    const defaultCenter: [number, number] = center || [106.7009, 10.7769]; // Saigon (lng, lat)
    const defaultZoom = zoom || 13;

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
            center: defaultCenter,
            zoom: defaultZoom,
        });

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

        // Add new markers
        locations.forEach((loc) => {
            const popupHTML = createPopupHTML(loc);

            const popup = new maplibregl.Popup({
                offset: 25,
                maxWidth: '240px',
            }).setHTML(popupHTML);

            const marker = new maplibregl.Marker({ color: '#3B82F6' })
                .setLngLat([loc.lng, loc.lat])
                .setPopup(popup)
                .addTo(map.current!);

            markersRef.current.push(marker);
        });

        // Auto-fit bounds (skip in single location mode)
        if (!singleLocationMode && locations.length > 0) {
            const bounds = new maplibregl.LngLatBounds();
            locations.forEach((loc) => {
                bounds.extend([loc.lng, loc.lat]);
            });

            map.current.fitBounds(bounds, {
                padding: 50,
            });
        }
    }, [locations, singleLocationMode]);

    const handleStyleChange = (newStyle: MapStyle) => {
        setMapStyle(newStyle);
    };

    if (!openMapVNConfig.apiKey) {
        return (
            <div className="w-full h-full flex items-center 
                            justify-center bg-gray-100 
                            border-l border-gray-200">
                <div className="text-center p-6">
                    <p className="text-red-600 font-semibold mb-2">
                        Thiếu OpenMapVN API Key
                    </p>

                    <p className="text-sm text-gray-600">
                        Vui lòng thêm VITE_OPENMAPVN_API_KEY vào .env.local
                    </p>
                </div>
            </div>
        );
    }

    return (
        <div className="w-full h-full border-l border-gray-200 relative">
            <div ref={mapContainer} className="w-full h-full" />
            <StyleSwitcher onStyleChange={handleStyleChange} initialStyle="bright" />
        </div>
    );
}