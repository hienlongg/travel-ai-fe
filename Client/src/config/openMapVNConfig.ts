export type MapStyle = 'streets' | 'bright' | 'night' | 'satellite';

export interface OpenMapVNConfig {
    apiKey: string;
    defaultStyle: MapStyle;
    defaultCenter: [number, number]; // [lng, lat]
    defaultZoom: number;
}

// OpenMapVN base URL
const OPENMAPVN_BASE_URL = 'https://maptiles.openmap.vn';

// Get OpenMapVN API key from environment variable
export const OPENMAPVN_API_KEY = import.meta.env.VITE_OPENMAPVN_API_KEY || '';

// OpenMapVN style URLs (official styles from OpenMapVN)
export const OPENMAPVN_STYLES: Record<MapStyle, string> = {
    streets: `${OPENMAPVN_BASE_URL}/styles/day-v1/style.json`,
    bright: `${OPENMAPVN_BASE_URL}/styles/day-v1/style.json`, // Same as streets
    night: `${OPENMAPVN_BASE_URL}/styles/night-v1/style.json`,
    satellite: `${OPENMAPVN_BASE_URL}/styles/satellite-v1/style.json`,
};

// Default configuration
export const openMapVNConfig: OpenMapVNConfig = {
    apiKey: OPENMAPVN_API_KEY,
    defaultStyle: 'streets',
    defaultCenter: [106.0, 16.0], // Vietnam center (lng, lat)
    defaultZoom: 6,
};

// Validate API key
if (!OPENMAPVN_API_KEY) {
    console.warn(
        '⚠️ OpenMapVN API key not found. Please add VITE_OPENMAPVN_API_KEY to your .env.local file.\n' +
        'Get your API key at: https://openmap.vn/'
    );
}

// Helper to get full style URL with API key
export function getStyleUrl(style: MapStyle): string {
    return `${OPENMAPVN_STYLES[style]}?apikey=${OPENMAPVN_API_KEY}`;
}
