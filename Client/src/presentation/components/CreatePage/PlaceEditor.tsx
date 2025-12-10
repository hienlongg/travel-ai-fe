import { useState } from 'react';
import { X, Plus } from 'lucide-react';
import LocationAutocomplete from '../Common/LocationAutocomplete';
import type { PlaceItem, LocationData } from '../../../types/post';

interface PlaceEditorProps {
    place?: PlaceItem;
    onSave: (place: PlaceItem) => void;
    onCancel: () => void;
}

// Modal for adding/editing a place in the list template
export default function PlaceEditor({ place, onSave, onCancel }: PlaceEditorProps) {
    const [title, setTitle] = useState(place?.title || '');
    const [description, setDescription] = useState(place?.description || '');
    const [tips, setTips] = useState<string[]>(place?.tips || []);
    const [location, setLocation] = useState<LocationData | null>(place?.location || null);
    const [newTip, setNewTip] = useState('');

    const handleAddTip = () => {
        if (newTip.trim()) {
            setTips([...tips, newTip.trim()]);
            setNewTip('');
        }
    };

    const handleRemoveTip = (index: number) => {
        setTips(tips.filter((_, i) => i !== index));
    };

    const handleSave = () => {
        if (!title.trim()) {
            alert('Place title is required');
            return;
        }

        onSave({
            title: title.trim(),
            description: description.trim(),
            tips,
            location: location || undefined,
            images: [], // Images will be auto-fetched by backend
        });
    };

    return (
        <div className="fixed inset-0 bg-black/50 flex 
                        items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl shadow-xl max-w-2xl 
                            w-full max-h-[90vh] overflow-y-auto">
                {/* Header */}
                <div className="sticky top-0 bg-white border-b 
                                border-gray-200 px-6 py-4 
                                flex items-center justify-between">
                    <h2 className="text-xl font-bold text-gray-900">
                        {place ? 'Edit Place' : 'Add Place'}
                    </h2>

                    <button
                        onClick={onCancel}
                        className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                    >
                        <X className="w-5 h-5" />
                    </button>
                </div>

                {/* Content */}
                <div className="p-6 space-y-6">
                    {/* Title */}
                    <div>
                        <label htmlFor="place-title" 
                               className="block text-sm font-semibold text-gray-900 mb-2">
                            Place Title *
                        </label>

                        <input
                            id="place-title"
                            type="text"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            placeholder="e.g., Ben Thanh Market"
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg 
                                       focus:outline-none focus:ring-2 focus:ring-blue-500 
                                       focus:border-transparent"
                        />
                    </div>

                    {/* Description */}
                    <div>
                        <label htmlFor="place-description" 
                               className="block text-sm font-semibold text-gray-900 mb-2">
                            Description (Optional)
                        </label>

                        <textarea
                            id="place-description"
                            value={description}
                            onChange={(e) => setDescription(e.target.value)}
                            placeholder="Add a description..."
                            rows={3}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg 
                         focus:outline-none focus:ring-2 focus:ring-blue-500 
                         focus:border-transparent resize-none"
                        />
                    </div>

                    {/* Location (Optional) */}
                    <div>
                        <label className="block text-sm font-semibold text-gray-900 mb-2">
                            Specific Location (Optional)
                        </label>
                        <LocationAutocomplete
                            value={location}
                            onChange={setLocation}
                            placeholder="Search for specific location..."
                        />

                        <p className="mt-1 text-xs text-gray-500">
                            Add coordinates to show this place on the map
                        </p>
                    </div>

                    {/* Tips */}
                    <div>
                        <label className="block text-sm font-semibold text-gray-900 mb-2">
                            My Tips
                        </label>

                        {/* Existing Tips */}
                        {tips.length > 0 && (
                            <div className="space-y-2 mb-3">
                                {tips.map((tip, index) => (
                                    <div
                                        key={index}
                                        className="flex items-start gap-2 p-3 bg-gray-50 rounded-lg group"
                                    >
                                        <span className="text-gray-600 mt-0.5">-</span>
                                        <span className="flex-1 text-gray-900">{tip}</span>
                                        <button
                                            onClick={() => handleRemoveTip(index)}
                                            className="opacity-0 group-hover:opacity-100 p-1  
                                                       rounded transition-all hover:bg-gray-200"
                                        >
                                            <X className="w-4 h-4 text-gray-600" />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}

                        {/* Add New Tip */}
                        <div className="flex gap-2">
                            <input
                                type="text"
                                value={newTip}
                                onChange={(e) => setNewTip(e.target.value)}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter') {
                                        e.preventDefault();
                                        handleAddTip();
                                    }
                                }}
                                placeholder="Add a tip..."
                                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg 
                                           focus:outline-none focus:ring-2 focus:ring-blue-500 
                                           focus:border-transparent"
                            />
                            <button
                                onClick={handleAddTip}
                                className="px-4 py-2 bg-gray-100 text-gray-700  
                                           hover:bg-gray-200 transition-colors 
                                           font-medium rounded-lg flex items-center gap-2"
                            >
                                <Plus className="w-4 h-4" />
                                Add
                            </button>
                        </div>

                        <p className="mt-1 text-xs text-gray-500">
                            Press Enter or click Add to save a tip
                        </p>
                    </div>
                </div>

                {/* Footer */}
                <div className="sticky bottom-0 bg-white border-t 
                                border-gray-200 px-6 py-4 flex 
                                justify-end gap-3">
                    <button
                        onClick={onCancel}
                        className="px-6 py-2 text-gray-700 font-medium hover:bg-gray-100 
                       rounded-lg transition-colors"
                    >
                        Cancel
                    </button>

                    <button
                        onClick={handleSave}
                        className="px-6 py-3 bg-black text-white font-semibold rounded-full 
                       hover:bg-gray-800 transition-colors"
                    >
                        {place ? 'Update' : 'Add'} Place
                    </button>
                </div>
            </div>
        </div>
    );
}
