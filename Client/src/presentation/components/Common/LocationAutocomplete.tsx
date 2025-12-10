import { useState, useEffect, useRef } from 'react';
import type { LocationData } from '../../../types/post';

interface LocationSuggestion {
    displayName: string;
    name: string;
    lat: number;
    lng: number;
}

interface LocationAutocompleteProps {
    value: LocationData | null;
    onChange: (location: LocationData | null) => void;
    placeholder?: string;
    className?: string;
}

/*
- Location autocomplete using OpenStreetMap Nominatim API
- Provides debounced search with dropdown suggestions
*/
export default function LocationAutocomplete({
    value,
    onChange,
    placeholder = 'Search for a location...',
    className = '',
}: LocationAutocompleteProps) {
    const [inputValue, setInputValue] = useState(value?.name || '');
    const [suggestions, setSuggestions] = useState<LocationSuggestion[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [showDropdown, setShowDropdown] = useState(false);
    const debounceTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
    const wrapperRef = useRef<HTMLDivElement>(null);

    // Close dropdown when clicking outside
    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
                setShowDropdown(false);
            }
        }

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    // Fetch suggestions from Nominatim
    const fetchSuggestions = async (query: string) => {
        if (!query.trim() || query.length < 2) {
            setSuggestions([]);
            return;
        }

        setIsLoading(true);
        try {
            const url = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(
                query
            )}&format=json&limit=5&addressdetails=1`;

            const res = await fetch(url, {
                headers: {
                    'Accept-Language': 'vi-VN,vi;q=0.9,en;q=0.8',
                },
            });

            const data = await res.json();

            const results: LocationSuggestion[] = data.map((item: any) => ({
                displayName: item.display_name,
                name: item.display_name.split(',')[0].trim(),
                lat: parseFloat(item.lat),
                lng: parseFloat(item.lon),
            }));

            setSuggestions(results);
            setShowDropdown(true);
        } catch (error) {
            console.error('Failed to fetch location suggestions:', error);
            setSuggestions([]);
        } finally {
            setIsLoading(false);
        }
    };

    // Handle input change with debounce
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newValue = e.target.value;
        setInputValue(newValue);

        // Clear previous timer
        if (debounceTimer.current) {
            clearTimeout(debounceTimer.current);
        }

        // Set new timer
        debounceTimer.current = setTimeout(() => {
            fetchSuggestions(newValue);
        }, 300);
    };

    // Handle suggestion selection
    const handleSelectSuggestion = (suggestion: LocationSuggestion) => {
        setInputValue(suggestion.name);
        onChange({
            name: suggestion.name,
            lat: suggestion.lat,
            lng: suggestion.lng,
        });
        setShowDropdown(false);
        setSuggestions([]);
    };

    // Handle input blur
    const handleBlur = () => {
        // If no location selected and input is empty, clear the value
        if (!inputValue.trim()) {
            onChange(null);
        }
    };

    return (
        <div ref={wrapperRef} className={`relative ${className}`}>
            <input
                type="text"
                value={inputValue}
                onChange={handleInputChange}
                onBlur={handleBlur}
                onFocus={() => {
                    if (suggestions.length > 0) {
                        setShowDropdown(true);
                    }
                }}
                placeholder={placeholder}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg 
                   focus:outline-none focus:ring-2 focus:ring-blue-500 
                   focus:border-transparent transition-all"
            />

            {isLoading && (
                <div className="absolute right-3 top-1/2 -translate-y-1/2">
                    <div className="w-5 h-5 border-2 border-blue-500 border-t-transparent 
                          rounded-full animate-spin" />
                </div>
            )}

            {showDropdown && suggestions.length > 0 && (
                <div className="absolute z-50 w-full mt-2 bg-white border border-gray-200 
                        rounded-lg shadow-lg max-h-60 overflow-y-auto">
                    {suggestions.map((suggestion, index) => (
                        <button
                            key={index}
                            type="button"
                            onClick={() => handleSelectSuggestion(suggestion)}
                            className="w-full px-4 py-3 text-left hover:bg-gray-50 
                         transition-colors border-b border-gray-100 
                         last:border-b-0 focus:outline-none focus:bg-gray-50"
                        >
                            <div className="font-medium text-gray-900 text-sm">
                                {suggestion.name}
                            </div>
                            <div className="text-xs text-gray-500 mt-1 line-clamp-1">
                                {suggestion.displayName}
                            </div>
                        </button>
                    ))}
                </div>
            )}

            {showDropdown && !isLoading && suggestions.length === 0 && inputValue.length >= 2 && (
                <div className="absolute z-50 w-full mt-2 bg-white border border-gray-200 
                        rounded-lg shadow-lg px-4 py-3 text-sm text-gray-500">
                    No locations found
                </div>
            )}
        </div>
    );
}
