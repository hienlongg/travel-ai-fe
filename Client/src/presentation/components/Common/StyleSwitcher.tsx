import { useState, useEffect } from 'react';
import type { MapStyle } from '../../../config/openMapVNConfig';

interface StyleSwitcherProps {
    onStyleChange: (style: MapStyle) => void;
    initialStyle?: MapStyle;
}

const STORAGE_KEY = 'openmapvn-preferred-style';

const STYLE_OPTIONS: { value: MapStyle; label: string; icon: string }[] = [
    { value: 'bright', label: 'Bright', icon: '☀️' },
    { value: 'night', label: 'Night', icon: '🌙' },
    { value: 'satellite', label: 'Satellite', icon: '🛰️' },
];

export default function StyleSwitcher({ onStyleChange, initialStyle = 'bright' }: StyleSwitcherProps) {
    const [selectedStyle, setSelectedStyle] = useState<MapStyle>(() => {
        // Load from localStorage or use initial
        const saved = localStorage.getItem(STORAGE_KEY) as MapStyle | null;
        return saved || initialStyle;
    });

    useEffect(() => {
        // Notify parent on mount with saved preference
        onStyleChange(selectedStyle);
    }, []);

    const handleStyleChange = (style: MapStyle) => {
        setSelectedStyle(style);
        localStorage.setItem(STORAGE_KEY, style);
        onStyleChange(style);
    };

    return (
        <div className="absolute top-4 left-4 z-10">
            <div className="flex gap-2">
                {STYLE_OPTIONS.map((option) => (
                    <button
                        key={option.value}
                        onClick={() => handleStyleChange(option.value)}
                        className={`px-5 py-2 rounded-full text-sm 
                                    font-bold whitespace-nowrap 
                                    border flex items-center 
                                    gap-2 transition-all 
                                    ${selectedStyle === option.value
                                ? 'bg-black text-white border-black scale-90 shadow-md'
                                : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'
                            }`}
                        title={`Chuyển sang ${option.label}`}
                    >
                        <span>{option.icon}</span>
                        <span className="hidden sm:inline">{option.label}</span>
                    </button>
                ))}
            </div>
        </div>
    );
}
