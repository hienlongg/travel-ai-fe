import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MapPin, Heart, Eye, ArrowLeft, Share2 } from 'lucide-react';
import Sidebar from '../components/Common/SideBar';
import MapView from '../components/TravelLogPage/MapView';
import { getPost, toggleLike } from '../../utils/postApi';
import type { Post, PlaceItem } from '../../types/post';
import type { LocationItem } from '../../types/location';

// Post Detail Page - Display full post content
export default function PostDetailPage() {
    const { postId } = useParams<{ postId: string }>();
    const navigate = useNavigate();
    const [post, setPost] = useState<Post | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [activeTab, setActiveTab] = useState<'overview' | 'map'>('overview');
    const [isLiked, setIsLiked] = useState(false);

    useEffect(() => {
        if (!postId) return;

        async function fetchPost() {
            if (!postId) {
                setError('Post ID is required');
                setLoading(false);
                return;
            }

            setLoading(true);
            setError(null);

            try {
                const data = await getPost(postId);
                setPost(data);
                // Check if user has liked (would need user ID from auth context)
                // For now, just set to false
                setIsLiked(false);
            } catch (err: any) {
                console.error('Failed to fetch post:', err);
                setError(err.message || 'Failed to load post');
            } finally {
                setLoading(false);
            }
        }

        fetchPost();
    }, [postId]);

    const handleLike = async () => {
        if (!post) return;

        try {
            await toggleLike(post.id);
            setIsLiked(!isLiked);
            // Update like count
            setPost({
                ...post,
                likeCount: isLiked ? post.likeCount - 1 : post.likeCount + 1,
            });
        } catch (error) {
            console.error('Failed to toggle like:', error);
        }
    };

    const handleShare = () => {
        if (navigator.share && post) {
            navigator.share({
                title: post.title,
                text: post.description,
                url: window.location.href,
            }).catch((error) => console.log('Error sharing:', error));
        } else {
            // Fallback: copy to clipboard
            navigator.clipboard.writeText(window.location.href);
            alert('Link copied to clipboard!');
        }
    };

    // Parse places from content
    let places: PlaceItem[] = [];
    if (post) {
        try {
            const content = JSON.parse(post.content);
            if (content.places && Array.isArray(content.places)) {
                places = content.places;
            }
        } catch (e) {
            // Content not JSON
        }
    }

    // Convert places to LocationItem for map
    const mapLocations: LocationItem[] = places
        .filter((p) => p.location?.lat && p.location?.lng)
        .map((p, index) => ({
            id: index + 1, // Start from 1 to avoid conflict with main location
            name: p.title,
            address: p.location?.name || '',
            category: 'Attractions' as const,
            imageUrls: p.images || [],
            lat: p.location!.lat as number,
            lng: p.location!.lng as number,
            isFavorite: false,
        }));

    // Add main post location if it has coordinates
    const allMapLocations: LocationItem[] = [];
    if (post?.location?.lat && post?.location?.lng) {
        allMapLocations.push({
            id: 0,
            name: post.title,
            address: post.location.name || '',
            imageUrls: post.images,
            lat: post.location.lat,
            lng: post.location.lng,
            notes: post.description || '',
            isFavorite: false,
        });
    }
    // Add all places
    allMapLocations.push(...mapLocations);

    if (loading) {
        return (
            <div className="flex h-screen w-full bg-white items-center justify-center">
                <div className="w-12 h-12 border-4 border-gray-300 
                                border-t-black rounded-full animate-spin" />
            </div>
        );
    }

    if (error || !post) {
        return (
            <div className="flex h-screen w-full bg-white items-center justify-center">
                <div className="text-center">
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">
                        {error || 'Post not found'}
                    </h2>
                    <button
                        onClick={() => navigate('/inspiration')}
                        className="px-6 py-3 bg-black text-white font-semibold rounded-full 
                     hover:bg-gray-800 transition-colors"
                    >
                        Back to Inspiration
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="flex h-screen w-full bg-white overflow-hidden">
            {/* Sidebar */}
            <div className="shrink-0 h-full relative z-[2000]">
                <Sidebar />
            </div>

            {/* Main Content - Full width of remaining space */}
            <div className="flex-1 overflow-y-auto">
                {/* Hero Image */}
                {post.images && post.images.length > 0 && (
                    <div className="relative h-96 bg-gray-100">
                        <img
                            src={post.images[0]}
                            alt={post.title}
                            className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t 
                                        from-black/60 to-transparent" />

                        {/* Back button */}
                        <button
                            onClick={() => navigate(-1)}
                            className="absolute top-6 left-6 w-10 h-10 
                                       bg-white/90 backdrop-blur-sm 
                       rounded-full flex items-center justify-center hover:bg-white 
                       transition-colors"
                        >
                            <ArrowLeft className="w-5 h-5 text-gray-900" />
                        </button>
                    </div>
                )}

                {/* Content - Centered with max-width */}
                <div className="max-w-5xl mx-auto px-8 py-8">
                    {/* Header */}
                    <div className="mb-6">
                        <h1 className="text-4xl font-bold text-gray-900 mb-4">
                            {post.title}
                        </h1>

                        {/* Meta info */}
                        <div className="flex items-center gap-6 text-gray-600 mb-4">
                            {post.location && (
                                <div className="flex items-center gap-2">
                                    <MapPin className="w-5 h-5" />
                                    <span>{post.location.name}</span>
                                </div>
                            )}
                            <div className="flex items-center gap-2">
                                <Eye className="w-5 h-5" />
                                <span>{post.views} views</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <Heart className="w-5 h-5" />
                                <span>{post.likeCount} likes</span>
                            </div>
                        </div>

                        {/* Author */}
                        <div className="flex items-center gap-3 pb-6 border-b border-gray-200">
                            <div className="w-12 h-12 bg-black rounded-full 
                                            flex items-center justify-center 
                                            text-white text-lg font-semibold">
                                {post.author.email?.[0]?.toUpperCase() || 'U'}
                            </div>
                            <div>
                                <div className="font-semibold text-gray-900">
                                    {post.author.email?.split('@')[0] || 'Anonymous'}
                                </div>

                                <div className="text-sm text-gray-500">
                                    {new Date(post.createdAt).toLocaleDateString('en-US', {
                                        year: 'numeric',
                                        month: 'long',
                                        day: 'numeric',
                                    })}
                                </div>
                            </div>

                            {/* Action buttons */}
                            <div className="ml-auto flex items-center gap-3">
                                <button
                                    onClick={handleLike}
                                    className={`flex items-center gap-2 px-4 py-2 rounded-full 
                           font-medium transition-colors
                           ${isLiked
                                            ? 'bg-red-50 text-red-600'
                                            : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                                >
                                    <Heart className={`w-5 h-5 ${isLiked ? 'fill-red-600' : ''}`} />
                                    Like
                                </button>
                                <button
                                    onClick={handleShare}
                                    className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 
                           rounded-full font-medium hover:bg-gray-200 transition-colors"
                                >
                                    <Share2 className="w-5 h-5" />
                                    Share
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Tabs */}
                    <div className="flex items-center gap-6 mb-6 border-b border-gray-200">
                        <button
                            onClick={() => setActiveTab('overview')}
                            className={`pb-3 px-1 font-semibold transition-colors relative
                       ${activeTab === 'overview'
                                    ? 'text-gray-900'
                                    : 'text-gray-500 hover:text-gray-700'}`}
                        >
                            Overview
                            {activeTab === 'overview' && (
                                <div className="absolute bottom-0 left-0 
                                                right-0 h-0.5 bg-black" />
                            )}
                        </button>

                        {allMapLocations.length > 0 && (
                            <button
                                onClick={() => setActiveTab('map')}
                                className={`pb-3 px-1 font-semibold 
                                            transition-colors relative
                         ${activeTab === 'map'
                                        ? 'text-gray-900'
                                        : 'text-gray-500 hover:text-gray-700'}`}
                            >
                                Map
                                {activeTab === 'map' && (
                                    <div className="absolute bottom-0 left-0 
                                                    right-0 h-0.5 bg-black" />
                                )}
                            </button>
                        )}
                    </div>

                    {/* Tab Content */}
                    {activeTab === 'overview' ? (
                        <div className="space-y-8">
                            {/* Description */}
                            {post.description && (
                                <div>
                                    <p className="text-lg text-gray-700 leading-relaxed">
                                        {post.description}
                                    </p>
                                </div>
                            )}

                            {/* Tags */}
                            {post.tags && post.tags.length > 0 && (
                                <div className="flex flex-wrap gap-2">
                                    {post.tags.map((tag, index) => (
                                        <span
                                            key={index}
                                            className="px-4 py-2 bg-gray-100 text-gray-700 
                                                       rounded-full font-medium text-sm"
                                        >
                                            #{tag}
                                        </span>
                                    ))}
                                </div>
                            )}

                            {/* Places */}
                            {places.length > 0 && (
                                <div>
                                    <h2 className="text-2xl font-bold text-gray-900 mb-6">
                                        Places ({places.length})
                                    </h2>
                                    <div className="space-y-6">
                                        {places.map((place, index) => (
                                            <div
                                                key={index}
                                                className="bg-gray-50 rounded-xl p-6 hover:bg-gray-100 
                                                           transition-colors"
                                            >
                                                <h3 className="text-xl font-bold text-gray-900 mb-2">
                                                    {index + 1}. {place.title}
                                                </h3>

                                                {place.description && (
                                                    <p className="text-gray-700 mb-4">
                                                        {place.description}
                                                    </p>
                                                )}

                                                {place.location && (
                                                    <div className="flex items-center gap-2 text-gray-600 mb-4">
                                                        <MapPin className="w-4 h-4" />

                                                        <span className="text-sm">
                                                            {place.location.name}
                                                        </span>
                                                    </div>
                                                )}

                                                {place.tips && place.tips.length > 0 && (
                                                    <div>
                                                        <p className="font-semibold text-gray-900 mb-2">
                                                            My tips:
                                                        </p>

                                                        <ul className="space-y-2">
                                                            {place.tips.map((tip, tipIndex) => (
                                                                <li key={tipIndex} 
                                                                    className="flex gap-2 text-gray-700">
                                                                    <span className="text-gray-400">•</span>
                                                                    <span>{tip}</span>
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    </div>
                                                )}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    ) : (
                        /* Map Tab */
                        <div className="h-[600px] rounded-xl overflow-hidden border border-gray-200">
                            <MapView locations={allMapLocations} />
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
