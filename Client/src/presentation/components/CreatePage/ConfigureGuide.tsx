import { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import LocationAutocomplete from '../Common/LocationAutocomplete';
import MapView from '../TravelLogPage/MapView';
import type { LocationData } from '../../../types/post';

interface ConfigureGuideProps {
    initialTitle?: string;
    initialLocation?: LocationData | null;
    initialTemplate?: 'blank' | 'list' | 'itinerary';
    onNext: (data: { title: string; location: LocationData; template: 'blank' | 'list' | 'itinerary' }) => void;
    onBack?: () => void;
}

/**
 * Step 1: Configure guide - Title, Location, Template selection
 * Matches the Mindtrip "Configure your guide" screen
 */
export default function ConfigureGuide({
    initialTitle = '',
    initialLocation = null,
    initialTemplate = 'list',
    onNext,
    onBack,
}: ConfigureGuideProps) {
    const [title, setTitle] = useState(initialTitle);
    const [location, setLocation] = useState<LocationData | null>(initialLocation);
    // Template is always 'list' - no state needed
    const [errors, setErrors] = useState<{ title?: string; location?: string }>({});

    const validateForm = (): boolean => {
        const newErrors: { title?: string; location?: string } = {};

        if (!title.trim()) {
            newErrors.title = 'Title is required';
        } else if (title.trim().length < 5) {
            newErrors.title = 'Title must be at least 5 characters';
        } else if (title.trim().length > 200) {
            newErrors.title = 'Title must not exceed 200 characters';
        }

        if (!location) {
            newErrors.location = 'Location is required';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleNext = () => {
        if (validateForm() && location) {
            // Always use 'list' template
            onNext({ title: title.trim(), location, template: 'list' });
        }
    };

    return (
        <div className="h-full bg-gray-50 flex flex-col overflow-y-auto">
            {/* Header */}
            <div className="bg-white border-b border-gray-200 px-6 py-4 shrink-0">
                <div className="flex items-center gap-4">
                    {onBack && (
                        <button
                            onClick={onBack}
                            className="flex items-center gap-2 text-gray-600 
                                       hover:text-gray-900 transition-colors"
                        >
                            <ArrowLeft className="w-5 h-5" />
                        </button>
                    )}

                    <h1 className="text-2xl font-bold text-gray-900">
                        Create Your Guide
                    </h1>
                </div>
            </div>

            {/* Main Content */}
            <div className="flex-1 flex items-start justify-center 
                            p-6 pt-12 overflow-y-auto">
                <div className="w-full max-w-2xl">
                    {/* Title Section */}
                    <div className="text-center mb-8">
                        <h2 className="text-3xl font-bold text-gray-900 mb-2">
                            Configure your guide
                        </h2>

                        <p className="text-gray-600">
                            Choose a title, location and template for your guide.
                        </p>
                    </div>

                    {/* Form */}
                    <div className="bg-white rounded-2xl shadow-sm border 
                                    border-gray-200 p-8 space-y-6">
                        {/* Title Input */}
                        <div>
                            <label htmlFor="title" 
                                   className="block text-sm font-semibold 
                                              text-gray-900 mb-2">
                                Title
                            </label>

                            <input
                                id="title"
                                type="text"
                                value={title}
                                onChange={(e) => {
                                    setTitle(e.target.value);
                                    setErrors((prev) => ({ ...prev, title: undefined }));
                                }}
                                placeholder="Choose your title"
                                className={`w-full px-4 py-3 border rounded-lg
                                           focus:outline-none focus:ring-2 focus:ring-blue-500
                                           focus:border-transparent transition-all
                                           ${errors.title ? 'border-red-500' : 'border-gray-300'}`}
                            />
                            {errors.title && (
                                <p className="mt-1 text-sm text-red-600">{errors.title}</p>
                            )}
                        </div>

                        {/* Location Input */}
                        <div>
                            <label htmlFor="location" 
                                   className="block text-sm font-semibold 
                                              text-gray-900 mb-2">
                                Location
                            </label>

                            <LocationAutocomplete
                                value={location}
                                onChange={(newLocation) => {
                                    setLocation(newLocation);
                                    setErrors((prev) => ({ ...prev, location: undefined }));
                                }}
                                placeholder="Choose your location"
                                className={errors.location ? 'border-red-500' : ''}
                            />
                            {errors.location && (
                                <p className="mt-1 text-sm text-red-600">{errors.location}</p>
                            )}
                        </div>

                        {/* Map Preview */}
                        {location && location.lat && location.lng && (
                            <div className="mt-6">
                                <label className="block text-sm font-semibold 
                                                  text-gray-900 mb-2">
                                    Location Preview
                                </label>

                                <div className="h-64 rounded-lg overflow-hidden 
                                                border border-gray-200">
                                    <MapView
                                        locations={[{
                                            id: 1,
                                            name: location.name,
                                            address: location.name,
                                            imageUrls: [],
                                            isFavorite: false,
                                            lat: location.lat,
                                            lng: location.lng,
                                        }]}
                                        center={[location.lng, location.lat]}
                                        zoom={12}
                                        singleLocationMode={true}
                                    />
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Footer Buttons */}
                    <div className="mt-8 flex justify-between items-center">
                        <button
                            onClick={onBack}
                            className="px-6 py-3 text-gray-700 font-medium 
                                       hover:bg-gray-100 rounded-lg transition-colors"
                        >
                            Back
                        </button>

                        <button
                            onClick={handleNext}
                            className="px-8 py-4 bg-black text-white font-semibold 
                                       hover:bg-gray-800 transition-colors disabled:opacity-50 
                                       disabled:cursor-not-allowed rounded-full" 
                            disabled={!title.trim() || !location}
                        >
                            Next
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
