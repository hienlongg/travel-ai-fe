import React, { useEffect, useState, type MouseEvent } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { type LocationItem } from '../../../data/TravelLogPage/travelData';

// --- Config Icon Leaflet (Giữ nguyên) ---
import iconMarker from 'leaflet/dist/images/marker-icon.png';
import iconRetina from 'leaflet/dist/images/marker-icon-2x.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';

const DefaultIcon = L.icon({
    iconUrl: iconMarker,
    iconRetinaUrl: iconRetina,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
});
L.Marker.prototype.options.icon = DefaultIcon;

// --- Helper Component: Auto Zoom (Giữ nguyên) ---
function MapUpdater({ locations }: { locations: LocationItem[] }) {
    const map = useMap();
    useEffect(() => {
        if (locations.length > 0) {
            const bounds = L.latLngBounds(locations.map(loc => [loc.lat, loc.lng]));
            map.fitBounds(bounds, { padding: [50, 50] });
        }
    }, [locations, map]);
    return null;
}

// =====================================================================
// --- COMPONENT MỚI: MapPopupCard ---
// Component này quản lý trạng thái ảnh riêng cho từng popup
// =====================================================================
interface MapPopupCardProps {
    loc: LocationItem;
}

const MapPopupCard: React.FC<MapPopupCardProps> = ({ loc }) => {
    // State riêng để quản lý ảnh đang hiển thị của card này
    const [currentImgIndex, setCurrentImgIndex] = useState(0);

    // Logic chuyển ảnh (giống hệt bên TravelLog Card)
    const nextImage = (e: MouseEvent) => {
        e.stopPropagation(); // Ngăn không cho sự kiện click lan ra map
        setCurrentImgIndex((prev) => (prev === loc.imageUrls.length - 1 ? 0 : prev + 1));
    };

    const prevImage = (e: MouseEvent) => {
        e.stopPropagation();
        setCurrentImgIndex((prev) => (prev === 0 ? loc.imageUrls.length - 1 : prev - 1));
    };

    return (
        <div className="w-[240px] font-sans bg-white flex flex-col group">
            {/* Phần Ảnh Header */}
            <div className="relative h-36 w-full overflow-hidden bg-gray-100">
                {/* Ảnh động theo state currentImgIndex */}
                <img 
                    src={loc.imageUrls[currentImgIndex]} 
                    alt={loc.name} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent pointer-events-none"></div>
                
                {/* --- CÁC NÚT ĐIỀU HƯỚNG (Chỉ hiện nếu có > 1 ảnh) --- */}
                {loc.imageUrls.length > 1 && (
                    <>
                        {/* Nút Prev */}
                        <button onClick={prevImage} className="absolute left-2 top-1/2 -translate-y-1/2 w-7 h-7 bg-white/80 hover:bg-white rounded-full shadow flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-20 text-gray-800">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" /></svg>
                        </button>
                        {/* Nút Next */}
                        <button onClick={nextImage} className="absolute right-2 top-1/2 -translate-y-1/2 w-7 h-7 bg-white/80 hover:bg-white rounded-full shadow flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-20 text-gray-800">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" /></svg>
                        </button>
                        {/* Dots Indicator */}
                        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1 z-20 p-1 rounded-full">
                            {loc.imageUrls.map((_, idx) => (
                                <div key={idx} className={`w-1.5 h-1.5 rounded-full shadow-sm transition-all ${idx === currentImgIndex ? 'bg-white scale-110' : 'bg-white/50'}`}></div>
                            ))}
                        </div>
                    </>
                )}

                {/* Icon Tim (Chỉ hiển thị, chưa có chức năng click trong popup này) */}
                <div className="absolute top-2 right-2 z-10">
                    <div className="w-7 h-7 bg-black/40 backdrop-blur-sm rounded-full flex items-center justify-center text-white">
                        {loc.isFavorite ? (
                                <svg className="w-4 h-4 text-red-500 fill-current" viewBox="0 0 24 24"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/></svg>
                        ) : (
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>
                        )}
                    </div>
                </div>
                
                {/* Badge Category */}
                <div className="absolute bottom-2 left-2 px-2 py-0.5 bg-black/50 backdrop-blur-md rounded text-[10px] text-white font-medium uppercase tracking-wide z-10">
                    {loc.category}
                </div>
            </div>

            {/* Phần Thông tin bên dưới */}
            <div className="p-3">
                <div className="flex justify-between items-start">
                    <h3 className="font-bold text-gray-900 text-sm leading-tight mb-1 line-clamp-2">{loc.name}</h3>
                    <div className="flex items-center gap-0.5 text-[10px] font-bold text-gray-700 bg-gray-100 px-1.5 py-0.5 rounded"><span>★</span> 4.5</div>
                </div>
                <p className="text-xs text-gray-500 line-clamp-2 mt-1">{loc.address}</p>
            </div>
        </div>
    );
};


// --- Main Component: MapView ---
type MapViewProps = {
    locations: LocationItem[];
};

export default function MapView({ locations }: MapViewProps) {
    const defaultCenter: [number, number] = [10.7769, 106.7009];

    return (
        <div className="w-full h-full border-l border-gray-200 relative">
            {/* CSS giữ nguyên như cũ */}
            <style>
                {`
                    .leaflet-popup-content-wrapper {
                        padding: 0 !important;
                        overflow: hidden !important;
                        border-radius: 12px !important;
                        box-shadow: 0 10px 25px -5px rgba(0, 0, 0, 0.1), 0 8px 10px -6px rgba(0, 0, 0, 0.1) !important;
                    }
                    .leaflet-popup-content {
                        margin: 0 !important;
                        width: auto !important;
                    }
                    .leaflet-popup-tip-container {}
                    .leaflet-popup-close-button { display: none !important; }
                `}
            </style>

            <MapContainer 
                center={defaultCenter} 
                zoom={13} 
                style={{ height: "100%", width: "100%" }}
                scrollWheelZoom={true}
            >
                <TileLayer
                    attribution='&copy; OpenStreetMap contributors'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                
                {locations.map((loc) => (
                    <Marker 
                        key={loc.id} 
                        position={[loc.lat, loc.lng]}
                        eventHandlers={{
                            mouseover: (event) => event.target.openPopup(),
                        }}
                    >
                        {/* Sử dụng component MapPopupCard thay vì viết HTML trực tiếp */}
                        <Popup closeButton={false} minWidth={240} maxWidth={240}>
                            <MapPopupCard loc={loc} />
                        </Popup>
                    </Marker>
                ))}
                
                <MapUpdater locations={locations} />
            </MapContainer>
        </div>
    );
}