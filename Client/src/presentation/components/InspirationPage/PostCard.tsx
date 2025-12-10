import { Heart, Share2, Trash2, MapPin } from 'lucide-react';
import { useState, useEffect } from 'react';
import type { Post } from '../../../types/post';
import { toggleSavePost, isPostSaved } from '../../../utils/saveApi';

interface PostCardProps {
    post: Post;
    onClick: () => void;
    showDelete?: boolean;
    onDelete?: (postId: string) => void;
}

/*
- Post Card Component - Displays post preview with image, metadata, and action buttons
*/
export default function PostCard({ post, onClick, showDelete = false, onDelete }: PostCardProps) {
    // Use Unsplash travel image as fallback instead of via.placeholder
    const heroImage = post.images[0] || 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=400&h=500&fit=crop';
    const [isSaved, setIsSaved] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    // Debug log
    console.log('PostCard render:', {
        postId: post.id,
        showDelete,
        hasOnDelete: !!onDelete
    });

    // Check if post is saved on mount
    useEffect(() => {
        async function checkSaved() {
            try {
                const saved = await isPostSaved(post.id);
                setIsSaved(saved);
            } catch (error) {
                console.error('Failed to check saved status:', error);
            }
        }
        checkSaved();
    }, [post.id]);

    // Parse content to get place count for lists
    let placeCount = 0;
    try {
        const content = JSON.parse(post.content);
        if (content.places && Array.isArray(content.places)) {
            placeCount = content.places.length;
        }
    } catch (e: unknown) {
        console.error("Invalid JSON in post.content", e);
    }

    const handleToggleSave = async (e: React.MouseEvent) => {
        e.stopPropagation();

        if (isLoading) return;

        setIsLoading(true);
        try {
            const result = await toggleSavePost(post.id);
            setIsSaved(result.isSaved);
        } catch (error: any) {
            console.error('Failed to toggle save:', error);
            if (error.message?.includes('401') || error.message?.includes('unauthorized')) {
                alert('Please login to save posts');
            } else {
                alert('Failed to save post. Please try again.');
            }
        } finally {
            setIsLoading(false);
        }
    };

    const handleShare = async (e: React.MouseEvent) => {
        e.stopPropagation();

        try {
            if (navigator.share) {
                await navigator.share({
                    title: post.title,
                    text: post.description || post.title,
                    url: window.location.origin + `/post/${post.id}`
                });
            } else {
                // Fallback: copy to clipboard
                await navigator.clipboard.writeText(window.location.origin + `/post/${post.id}`);
                alert('Link copied to clipboard!');
            }
        } catch (error) {
            console.error('Failed to share:', error);
        }
    };

    const handleDelete = (e: React.MouseEvent) => {
        e.stopPropagation();
        if (onDelete) {
            onDelete(post.id);
        }
    };

    return (
        <div
            onClick={(e) => {
                // Only navigate if clicked area is NOT a button
                const target = e.target as HTMLElement;
                if (target.tagName === 'BUTTON' || target.closest('button')) {
                    return;
                }
                onClick();
            }}
            className="group cursor-pointer"
        >
            {/* Image Container */}
            <div className="relative aspect-[4/5] rounded-2xl overflow-hidden mb-3 bg-gray-100">
                <img
                    src={heroImage}
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 
                               transition-transform duration-300"
                    onLoad={() => {
                        console.log('Image loaded successfully:', heroImage);
                    }}
                    onError={(e) => {
                        console.error('Failed to load image:', heroImage);
                        console.log('Post data:', {
                            id: post.id,
                            title: post.title,
                            images: post.images,
                            heroImage
                        });
                        // Fallback to Unsplash travel image
                        e.currentTarget.src = 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=400&h=500&fit=crop';
                    }}
                />

                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />

                {/* Place Count Badge */}
                {placeCount > 0 && (
                    <div className="absolute top-3 left-3 px-3 py-1 bg-white/90 backdrop-blur-sm 
                                    rounded-full text-sm font-medium text-gray-900">
                        {placeCount} places
                    </div>
                )}

                {/* Action Buttons - Always visible */}
                <div
                    className="absolute top-3 right-3 flex gap-2 z-20"
                    onClick={(e) => e.stopPropagation()}
                >
                    {/* Save/Favorite Button */}
                    <button
                        type="button"
                        onClick={handleToggleSave}
                        disabled={isLoading}
                        className={`w-10 h-10 rounded-full backdrop-blur-md shadow-sm
                                   flex items-center justify-center transition-colors
                                   ${isSaved ? 'bg-red-500 text-white' : 'bg-white/90 text-gray-700 hover:bg-white'}
                                   ${isLoading ? 'opacity-50 cursor-not-allowed' : ''}`}
                    >
                        <Heart
                            className={`w-5 h-5 pointer-events-none ${isSaved ? 'fill-current' : ''}`}
                        />
                    </button>

                    {/* Share Button */}
                    <button
                        type="button"
                        onClick={handleShare}
                        className="w-10 h-10 rounded-full bg-white/90 text-gray-700
                                   flex items-center justify-center hover:bg-white
                                   backdrop-blur-md shadow-sm transition-colors"
                    >
                        <Share2 className="w-5 h-5 pointer-events-none" />
                    </button>

                    {/* Delete Button - Only show if enabled */}
                    {showDelete && onDelete && (
                        <button
                            type="button"
                            onClick={handleDelete}
                            className="w-10 h-10 rounded-full bg-white/90 text-gray-700
                                       flex items-center justify-center hover:bg-red-500
                                       hover:text-white backdrop-blur-md shadow-sm 
                                       transition-colors"
                        >
                            <Trash2 className="w-5 h-5 pointer-events-none" />
                        </button>
                    )}
                </div>

                {/* Bottom info */}
                <div className="absolute bottom-4 left-4 right-4 text-white">
                    <h3 className="text-lg font-bold mb-1 line-clamp-2">
                        {post.title}
                    </h3>

                    {post.location && (
                        <div className="flex items-center gap-1 
                                        text-sm text-white/90">
                            <MapPin className="w-3.5 h-3.5" />

                            <span className="line-clamp-1">
                                {post.location.name}
                            </span>
                        </div>
                    )}
                </div>
            </div>

            {/* Author info */}
            <div className="flex items-center gap-2 px-1">
                <div className="w-6 h-6 bg-black rounded-full 
                                flex items-center justify-center 
                                text-white text-xs font-semibold">
                    {post.author.email?.[0]?.toUpperCase() || 'U'}
                </div>

                <span className="text-sm text-gray-600 line-clamp-1">
                    {post.author.email?.split('@')[0] || 'Anonymous'}
                </span>
            </div>
        </div>
    );
}
