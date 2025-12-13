import { useState } from 'react';
import { Plus, X, MapPin, FileText } from 'lucide-react';
import MapView from '../TravelLogPage/MapView';
import PlaceEditor from './PlaceEditor';
import TagInput from '../Common/TagInput';
import type { PlaceItem, LocationData } from '../../../types/post';
import type { LocationItem } from '../../../types/location';

interface ListTemplateEditorProps {
    title: string;
    location: LocationData;
    initialDescription?: string;
    initialPlaces?: PlaceItem[];
    initialTags?: string[];
    onBack: () => void;
    onPublish: (data: {
        description: string;
        places: PlaceItem[];
        tags: string[];
    }) => void;
}

/**
 * Step 2: Edit list template - Add places, description, tags
 * Matches Mindtrip's Places editor with Overview/Map tabs
 */
export default function ListTemplateEditor({
    title,
    location,
    initialDescription = '',
    initialPlaces = [],
    initialTags = [],
    onBack,
    onPublish,
}: ListTemplateEditorProps) {
    const [activeTab, setActiveTab] = useState<'overview' | 'map'>('overview');
    const [description, setDescription] = useState(initialDescription);
    const [places, setPlaces] = useState<PlaceItem[]>(initialPlaces);
    const [tags, setTags] = useState<string[]>(initialTags);
    const [editingPlaceIndex, setEditingPlaceIndex] = useState<number | null>(null);
    const [isAddingPlace, setIsAddingPlace] = useState(false);

    const handleAddPlace = (place: PlaceItem) => {
        setPlaces([...places, place]);
        setIsAddingPlace(false);
    };

    const handleUpdatePlace = (index: number, place: PlaceItem) => {
        const updated = [...places];
        updated[index] = place;
        setPlaces(updated);
        setEditingPlaceIndex(null);
    };

    const handleDeletePlace = (index: number) => {
        if (confirm('Delete this place?')) {
            setPlaces(places.filter((_, i) => i !== index));
        }
    };

    const handlePublish = () => {
        onPublish({ description, places, tags });
    };

    // Convert places to LocationItem for map display
    const mapLocations: LocationItem[] = places
        .filter((p) => p.location?.lat && p.location?.lng)
        .map((p, index) => ({
            id: index,
            name: p.title,
            address: p.location?.name || '',
            imageUrls: p.images || [],
            isFavorite: false,
            lat: p.location!.lat!,
            lng: p.location!.lng!,
        }));

    return (
        <div className="h-full bg-gray-50 flex flex-col overflow-hidden">
            {/* Header */}
            <div className="bg-white border-b border-gray-200 p-4 md:px-6 md:py-4 shrink-0">
                <div className="flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-bold text-gray-900">{title}</h1>
                        {location && (
                            <p className="text-gray-600 flex items-center gap-1 mt-1">
                                <MapPin className="w-4 h-4" />
                                {location.name}
                            </p>
                        )}
                    </div>
                    <div className="flex gap-3">
                        <button
                            onClick={onBack}
                            className="px-6 py-2 text-gray-700 font-medium hover:bg-gray-100 
                           rounded-lg transition-colors"
                        >
                            Back
                        </button>
                        <button
                            onClick={handlePublish}
                            className="px-6 py-3 bg-black text-white font-semibold rounded-full 
                           hover:bg-gray-800 transition-colors"
                        >
                            Publish
                        </button>
                    </div>
                </div>

                {/* Tabs */}
                <div className="flex gap-6 mt-4">
                    <button
                        onClick={() => setActiveTab('overview')}
                        className={`pb-2 px-1 font-medium transition-colors relative
                         ${activeTab === 'overview'
                                ? 'text-blue-600'
                                : 'text-gray-600 hover:text-gray-900'}`}
                    >
                        Overview
                        {activeTab === 'overview' && (
                            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600" />
                        )}
                    </button>
                    <button
                        onClick={() => setActiveTab('map')}
                        className={`pb-2 px-1 font-medium transition-colors relative
                         ${activeTab === 'map'
                                ? 'text-blue-600'
                                : 'text-gray-600 hover:text-gray-900'}`}
                    >
                        Map
                        {activeTab === 'map' && (
                            <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-600" />
                        )}
                    </button>
                </div>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto">
                <div className="max-w-6xl mx-auto p-6">
                    {activeTab === 'overview' ? (
                        <div className="space-y-6">
                            {/* Description */}
                            <div className="bg-white rounded-lg border border-gray-200 p-6">
                                <label className="block text-sm font-semibold text-gray-900 mb-2">
                                    Description (Optional)
                                </label>

                                <textarea
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                    placeholder="Enter a summary paragraph about this guide..."
                                    rows={4}
                                    maxLength={500}
                                    className="w-full px-4 py-3 border border-gray-300 rounded-lg 
                             focus:outline-none focus:ring-2 focus:ring-blue-500 
                             focus:border-transparent resize-none"
                                />

                                <p className="mt-1 text-xs text-gray-500">
                                    {description.length}/500 characters
                                </p>
                            </div>

                            {/* Tags */}
                            <div className="bg-white rounded-lg border border-gray-200 p-6">
                                <label className="block text-sm font-semibold text-gray-900 mb-2">
                                    Tags
                                </label>
                                <TagInput tags={tags} onChange={setTags} />
                            </div>

                            {/* Places Section */}
                            <div>
                                <div className="flex items-center justify-between mb-4">
                                    <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
                                        <FileText className="w-5 h-5" />
                                        Places
                                    </h2>

                                    <button
                                        onClick={() => setIsAddingPlace(true)}
                                        className="flex items-center gap-2 px-4 py-2 bg-black text-white 
                               font-medium rounded-full hover:bg-gray-800 transition-colors"
                                    >
                                        <Plus className="w-4 h-4" />
                                        Add Place
                                    </button>
                                </div>

                                {places.length === 0 ? (
                                    <div className="bg-white rounded-lg border 
                                                    border-gray-200 p-12 text-center">
                                        <FileText className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                                        <p className="text-gray-600 mb-4">
                                            No places added yet
                                        </p>

                                        <button
                                            onClick={() => setIsAddingPlace(true)}
                                            className="px-6 py-3 bg-black text-white font-medium rounded-full 
                                                       hover:bg-gray-800 transition-colors"
                                        >
                                            Add Your First Place
                                        </button>
                                    </div>
                                ) : (
                                    <div className="space-y-4">
                                        {places.map((place, index) => (
                                            <div
                                                key={index}
                                                className="bg-white rounded-lg border border-gray-200 p-6 
                                                           hover:border-gray-300 transition-colors"
                                            >
                                                <div className="flex justify-between items-start">
                                                    <div className="flex-1">
                                                        <h3 className="text-lg font-bold text-gray-900 mb-2">
                                                            {place.title}
                                                        </h3>
                                                        {place.description && (
                                                            <p className="text-gray-600 mb-3">{place.description}</p>
                                                        )}
                                                        {place.tips && place.tips.length > 0 && (
                                                            <div className="space-y-1">
                                                                <p className="text-sm font-semibold text-gray-700">
                                                                    My tips:
                                                                </p>
                                                                
                                                                <ul className="space-y-1">
                                                                    {place.tips.map((tip, tipIndex) => (
                                                                        <li key={tipIndex} 
                                                                            className="text-sm text-gray-600 flex gap-2">
                                                                            <span>-</span>
                                                                            <span>{tip}</span>
                                                                        </li>
                                                                    ))}
                                                                </ul>
                                                            </div>
                                                        )}
                                                    </div>
                                                    <div className="flex gap-2 ml-4">
                                                        <button
                                                            onClick={() => setEditingPlaceIndex(index)}
                                                            className="p-2 text-gray-600 hover:bg-gray-100  
                                                                       transition-colors rounded-lg"
                                                        >
                                                            Edit
                                                        </button>
                                                        <button
                                                            onClick={() => handleDeletePlace(index)}
                                                            className="p-2 text-red-600 hover:bg-red-50 
                                                                       transition-colors rounded-lg"
                                                        >
                                                            <X className="w-5 h-5" />
                                                        </button>
                                                    </div>
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    ) : (
                        /* Map Tab */
                        <div className="bg-white rounded-lg border 
                                        border-gray-200 overflow-hidden" 
                             style={{ height: 'calc(100vh - 200px)' }}>
                            {mapLocations.length > 0 ? (
                                <MapView locations={mapLocations} />
                            ) : (
                                <div className="h-full flex items-center justify-center">
                                    <div className="text-center">
                                        <MapPin className="w-12 h-12 text-gray-400 mx-auto mb-3" />
                                        <p className="text-gray-600">
                                            Add places with locations to see them on the map
                                        </p>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            </div>

            {/* Place Editor Modal */}
            {(isAddingPlace || editingPlaceIndex !== null) && (
                <PlaceEditor
                    place={editingPlaceIndex !== null ? places[editingPlaceIndex] : undefined}
                    onSave={(place) => {
                        if (editingPlaceIndex !== null)
                            handleUpdatePlace(editingPlaceIndex, place);
                        else
                            handleAddPlace(place)
                    }}
                    onCancel={() => {
                        setIsAddingPlace(false);
                        setEditingPlaceIndex(null);
                    }}
                />
            )}
        </div>
    );
}
