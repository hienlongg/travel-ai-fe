import { useState, useEffect } from 'react';
import { Heart, MapPin, Trash2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Common/SideBar';
import PostCard from '../components/InspirationPage/PostCard';
import { getSavedPosts, getSavedLocations, toggleSavePost, toggleSaveLocation } from '../../utils/saveApi';
import type { Post } from '../../types/post';

interface SavedLocation {
    name: string;
    address?: string;
    lat?: number;
    lng?: number;
    description?: string;
    imageUrl?: string;
    savedAt?: string;
}

// Saved Page - Display saved posts and favorite locations
export default function SavedPage() {
    const navigate = useNavigate();
    const [savedPosts, setSavedPosts] = useState<Post[]>([]);
    const [favoriteLocations, setFavoriteLocations] = useState<SavedLocation[]>([]);
    const [activeTab, setActiveTab] = useState<'posts' | 'locations'>('posts');
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    // Load saved items from backend
    useEffect(() => {
        async function loadSavedItems() {
            setLoading(true);
            setError(null);

            try {
                // Fetch both posts and locations in parallel
                const [postsData, locationsData] = await Promise.all([
                    getSavedPosts({ limit: 100 }),
                    getSavedLocations({ limit: 100 }),
                ]);

                setSavedPosts(postsData.posts);
                setFavoriteLocations(locationsData.locations);
            } catch (err: any) {
                console.error('Failed to load saved items:', err);
                setError(err.message || 'Failed to load saved items');
            } finally {
                setLoading(false);
            }
        }

        loadSavedItems();
    }, []);

    const handleRemovePost = async (postId: string) => {
        if (!confirm('Remove this post from saved?')) return;

        try {
            await toggleSavePost(postId);
            setSavedPosts(savedPosts.filter((post) => post.id !== postId));
        } catch (error: any) {
            console.error('Failed to remove post:', error);
            alert('Failed to remove post. Please try again.');
        }
    };

    const handleRemoveLocation = async (locationName: string) => {
        if (!confirm('Remove this location from saved?')) return;

        const location = favoriteLocations.find((loc) => loc.name === locationName);
        if (!location) return;

        try {
            await toggleSaveLocation({
                name: location.name,
                address: location.address,
                lat: location.lat,
                lng: location.lng,
                description: location.description,
                imageUrl: location.imageUrl,
            });
            setFavoriteLocations(favoriteLocations.filter((loc) => loc.name !== locationName));
        } catch (error: any) {
            console.error('Failed to remove location:', error);
            alert('Failed to remove location. Please try again.');
        }
    };

    return (
        <div className="flex h-screen w-full bg-white 
                        relative overflow-hidden">
            {/* Sidebar */}
            <div className="shrink-0 h-full relative z-[2000]">
                <Sidebar />
            </div>

            {/* Main Content */}
            <div className="flex-1 overflow-y-auto">
                <div className="p-4 md:px-8 md:py-8">
                    {/* Header */}
                    <div className="mb-8">
                        <h1 className="text-4xl font-bold text-gray-900 mb-2">
                            Saved
                        </h1>
                        
                        <p className="text-gray-600">
                            Your saved guides and favorite locations
                        </p>
                    </div>

                    {/* Tabs */}
                    <div className="flex items-center gap-3 mb-8 border-b border-gray-200">
                        <button
                            onClick={() => setActiveTab('posts')}
                            className={`px-5 py-3 font-medium transition-colors relative
                         ${activeTab === 'posts'
                                    ? 'text-gray-900'
                                    : 'text-gray-500 hover:text-gray-700'}`}
                        >
                            Guides
                            {activeTab === 'posts' && (
                                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-black" />
                            )}
                        </button>

                        <button
                            onClick={() => setActiveTab('locations')}
                            className={`px-5 py-3 font-medium transition-colors relative
                         ${activeTab === 'locations'
                                    ? 'text-gray-900'
                                    : 'text-gray-500 hover:text-gray-700'}`}
                        >
                            Locations
                            {activeTab === 'locations' && (
                                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-black" />
                            )}
                        </button>
                    </div>

                    {/* Error State */}
                    {error && (
                        <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
                            <p className="text-red-800">{error}</p>
                        </div>
                    )}

                    {/* Loading State */}
                    {loading && (
                        <div className="flex items-center justify-center py-20">
                            <div className="w-12 h-12 border-4 border-gray-300 border-t-black 
                              rounded-full animate-spin" />
                        </div>
                    )}

                    {/* Posts Tab */}
                    {!loading && activeTab === 'posts' && (
                        <>
                            {savedPosts.length === 0 ? (
                                <div className="bg-gray-50 rounded-lg p-12 text-center">
                                    <Heart className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                                        No saved guides yet
                                    </h3>
                                    <p className="text-gray-600 mb-6">
                                        Start saving guides to see them here
                                    </p>
                                    <button
                                        onClick={() => navigate('/inspiration')}
                                        className="px-6 py-3 bg-black text-white 
                                                   font-semibold rounded-full 
                                                   hover:bg-gray-800 transition-colors"
                                    >
                                        Browse Guides
                                    </button>
                                </div>
                            ) : (
                                <div className="grid grid-cols-1 md:grid-cols-2 
                                                lg:grid-cols-3 xl:grid-cols-4 gap-6">
                                    {savedPosts.map((post) => (
                                        <PostCard
                                            key={post.id}
                                            post={post}
                                            onClick={() => navigate(`/post/${post.id}`)}
                                            showDelete={true}
                                            onDelete={handleRemovePost}
                                        />
                                    ))}
                                </div>
                            )}
                        </>
                    )}

                    {/* Locations Tab */}
                    {!loading && activeTab === 'locations' && (
                        <>
                            {favoriteLocations.length === 0 ? (
                                <div className="bg-gray-50 rounded-lg p-12 text-center">
                                    <MapPin className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                                        No favorite locations yet
                                    </h3>
                                    <p className="text-gray-600 mb-6">
                                        Mark locations as favorites to see them here
                                    </p>
                                    <button
                                        onClick={() => navigate('/travellog')}
                                        className="px-6 py-3 bg-black text-white 
                                                   font-semibold rounded-full 
                                                   hover:bg-gray-800 transition-colors"
                                    >
                                        Go to Travel Log
                                    </button>
                                </div>
                            ) : (
                                <div className="grid grid-cols-1 md:grid-cols-2 
                                                lg:grid-cols-3 gap-6">
                                    {favoriteLocations.map((location, index) => (
                                        <div
                                            key={`${location.name}-${index}`}
                                            className="bg-white rounded-xl border border-gray-200 
                                                       overflow-hidden hover:shadow-lg 
                                                       transition-all group"
                                        >
                                            {/* Image */}
                                            <div className="relative h-48 bg-gray-100">
                                                {location.imageUrl ? (
                                                    <img
                                                        src={location.imageUrl}
                                                        alt={location.name}
                                                        className="w-full h-full object-cover"
                                                    />
                                                ) : (
                                                    <div className="w-full h-full flex 
                                                                    items-center justify-center">
                                                        <MapPin className="w-12 h-12 text-gray-400" />
                                                    </div>
                                                )}

                                                {/* Remove button */}
                                                <button
                                                    onClick={() => handleRemoveLocation(location.name)}
                                                    className="absolute top-3 right-3 w-8 
                                                               h-8 bg-white/90 backdrop-blur-sm 
                                                               rounded-full flex items-center 
                                                               justify-center opacity-0 
                                                               group-hover:opacity-100 
                                                               transition-opacity hover:bg-red-50"
                                                >
                                                    <Trash2 className="w-4 h-4 text-red-600" />
                                                </button>
                                            </div>

                                            {/* Content */}
                                            <div className="p-4">
                                                <h3 className="font-bold text-gray-900 mb-1 line-clamp-1">
                                                    {location.name}
                                                </h3>

                                                {location.address && (
                                                    <p className="text-sm text-gray-600 line-clamp-2">
                                                        {location.address}
                                                    </p>
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}
