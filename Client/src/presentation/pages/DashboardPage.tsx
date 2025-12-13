import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Common/SideBar';
import PostCard from '../components/InspirationPage/PostCard';
import type { Post } from '../../types/post';
import { useAuth } from '../../app/providers/AuthProvider';

const API_BASE = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:5000';

export default function DashboardPage() {
    const navigate = useNavigate();
    const { user, loading: authLoading } = useAuth();

    const [userPosts, setUserPosts] = useState<Post[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [activeTab, setActiveTab] = useState<'guides'>('guides');

    const userEmail = user?.email || 'Anonymous';
    const userName = userEmail.split('@')[0];
    const userInitial = userName[0]?.toUpperCase() || 'U';

    // Redirect if not authenticated
    useEffect(() => {
        if (!authLoading && !user) {
            navigate('/login');
        }
    }, [user, authLoading, navigate]);

    // Fetch posts ONLY when user is loaded
    useEffect(() => {
        if (!authLoading && user) {
            fetchUserPosts();
        }
    }, [user, authLoading]);

    const fetchUserPosts = async () => {
        if (!user) return;

        setLoading(true);
        setError(null);

        try {
            const response = await fetch(`${API_BASE}/api/posts`, {
                credentials: 'include',
            });

            if (!response.ok) {
                throw new Error('Failed to fetch posts');
            }

            const data = await response.json();

            const myPosts = (data.posts || []).filter((post: Post) => {
                const authorEmail = post.author?.email?.toLowerCase();
                const currentUserEmail = user.email?.toLowerCase();

                console.log('Comparing:', { authorEmail, userEmail: currentUserEmail });

                return authorEmail === currentUserEmail;
            });

            console.log('My posts:', myPosts);
            setUserPosts(myPosts);
        } catch (err: unknown) {
            console.error('Error fetching user posts:', err);
            const message =
                err instanceof Error ? err.message : 'Failed to load your posts';
            setError(message);
        } finally {
            setLoading(false);
        }
    };

    const handleDeletePost = async (postId: string) => {
        if (!confirm('Are you sure you want to delete this post?')) {
            return;
        }

        try {
            const response = await fetch(`${API_BASE}/api/posts/${postId}`, {
                method: 'DELETE',
                credentials: 'include',
            });

            if (!response.ok) {
                throw new Error('Failed to delete post');
            }

            setUserPosts((prev) => prev.filter((p) => p.id !== postId));
            alert('Post deleted successfully');
        } catch (err: unknown) {
            console.error('Error deleting post:', err);
            alert('Failed to delete post. Please try again.');
        }
    };

    // Show loading while auth is checking
    if (authLoading) {
        return (
            <div className="flex h-screen w-full bg-white overflow-hidden">
                <div className="shrink-0 h-full relative z-[2000]">
                    <Sidebar />
                </div>
                <div className="flex-1 flex items-center justify-center">
                    <div className="w-12 h-12 border-4 border-gray-300 
                                    border-t-black rounded-full animate-spin" />
                </div>
            </div>
        );
    }

    return (
        <div className="flex h-screen w-full bg-white overflow-hidden">
            <div className="shrink-0 h-full relative z-[2000]">
                <Sidebar />
            </div>

            <div className="flex-1 overflow-y-auto">
                <div className="max-w-7xl mx-auto p-4 md:px-6 md:py-6">
                    {/* Profile Header */}
                    <div className="mb-6 pb-6 border-b border-gray-200">
                        <div className="flex items-center gap-6">
                            <div className="w-24 h-24 bg-black rounded-full 
                                            flex items-center justify-center 
                                            text-white text-3xl font-bold shadow-lg">
                                {userInitial}
                            </div>

                            <div>
                                <h1 className="text-3xl font-bold text-gray-900 mb-1">
                                    {userName}
                                </h1>
                                <p className="text-gray-600 mb-4">{user?.email}</p>
                            </div>
                        </div>
                    </div>

                    {/* Tabs */}
                    <div className="flex items-center gap-8 mb-8 border-b border-gray-200">
                        <button
                            onClick={() => setActiveTab('guides')}
                            className={`pb-3 px-1 font-semibold transition-colors relative
                                ${
                                    activeTab === 'guides'
                                        ? 'text-gray-900'
                                        : 'text-gray-500 hover:text-gray-700'
                                }`}
                        >
                            Guides{' '}
                            {userPosts.length > 0 && (
                                <span className="text-gray-500 text-sm">
                                    ({userPosts.length})
                                </span>
                            )}
                            {activeTab === 'guides' && (
                                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-black" />
                            )}
                        </button>
                    </div>

                    {/* Loading State */}
                    {loading && (
                        <div className="flex items-center justify-center py-20">
                            <div className="w-12 h-12 border-4 border-gray-300 
                                            border-t-black rounded-full animate-spin" />
                        </div>
                    )}

                    {/* Error State */}
                    {error && (
                        <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-6">
                            <p className="text-red-800">{error}</p>
                        </div>
                    )}

                    {/* Empty State */}
                    {!loading && !error && userPosts.length === 0 && (
                        <div className="text-center py-20">
                            <div className="w-20 h-20 bg-gray-100 rounded-full 
                                            flex items-center justify-center mx-auto mb-4">
                                <svg
                                    className="w-10 h-10 text-gray-400"
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth={2}
                                        d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                                    />
                                </svg>
                            </div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-2">
                                No guides yet
                            </h3>
                            <p className="text-gray-600 mb-6">
                                Start creating your first travel guide
                            </p>
                            <button
                                onClick={() => navigate('/create')}
                                className="px-6 py-3 bg-black text-white font-semibold 
                                           rounded-full hover:bg-gray-800 transition-colors"
                            >
                                Create Guide
                            </button>
                        </div>
                    )}

                    {/* Posts Grid */}
                    {!loading && !error && userPosts.length > 0 && (
                        <div className="grid grid-cols-1 md:grid-cols-2 
                                        lg:grid-cols-3 xl:grid-cols-4 gap-6">
                            {userPosts.map((post) => (
                                <PostCard
                                    key={post.id}
                                    post={post}
                                    onClick={() => navigate(`/post/${post.id}`)}
                                    showDelete={true}
                                    onDelete={handleDeletePost}
                                />
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
