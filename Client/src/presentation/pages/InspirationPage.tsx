import { useState, useEffect } from 'react';
import { Plus, Search } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Sidebar from '../components/Common/SideBar';
import PostCard from '../components/InspirationPage/PostCard';
import { listPosts } from '../../utils/postApi';
import type { Post, PostFilters } from '../../types/post';

/*
- Inspiration Page - Mindtrip-style UI
- Browse community posts with tabs, search, and featured guides
*/
export default function InspirationPage() {
    const navigate = useNavigate();
    const [posts, setPosts] = useState<Post[]>([]);
    const [filters, setFilters] = useState<PostFilters>({
        page: 1,
        limit: 12,
        sort: 'newest',
    });
    const [pagination, setPagination] = useState({
        page: 1,
        limit: 12,
        total: 0,
        totalPages: 0,
    });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [activeTab, setActiveTab] = useState<'all' | 'itineraries' | 'lists'>('all');
    const [searchQuery, setSearchQuery] = useState('');

    // Fetch posts when filters change
    useEffect(() => {
        let isMounted = true;

        async function fetchPosts() {
            setLoading(true);
            setError(null);

            try {
                const response = await listPosts(filters);

                if (!isMounted) return;

                setPosts(response.posts);
                setPagination(response.pagination);
            } catch (err: any) {
                console.error('Failed to fetch posts:', err);
                if (!isMounted) return;
                setError(err.message || 'Failed to load posts');
            } finally {
                if (isMounted) setLoading(false);
            }
        }

        fetchPosts();

        return () => {
            isMounted = false;
        };
    }, [filters]);

    const handleTabChange = (tab: 'all' | 'itineraries' | 'lists') => {
        setActiveTab(tab);
        setFilters({
            ...filters,
            type: tab === 'all' ? undefined : tab === 'itineraries' ? 'itinerary' : 'guide',
            page: 1,
        });
    };

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        setFilters({
            ...filters,
            location: searchQuery || undefined,
            page: 1,
        });
    };

    const handlePageChange = (page: number) => {
        setFilters({ ...filters, page });
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <div className="flex h-screen w-full bg-white relative overflow-hidden">
            {/* Sidebar */}
            <div className="shrink-0 h-full relative z-[2000]">
                <Sidebar />
            </div>

            {/* Main Content */}
            <div className="flex-1 overflow-y-auto">
                <div className="px-8 py-8">
                    {/* Header */}
                    <div className="mb-8">
                        <h1 className="text-4xl font-bold text-gray-900 mb-6">
                            Inspiration
                        </h1>

                        <div className="flex gap-8 mb-8 border-b border-gray-200">
                            {[
                                { id: 'all', label: 'All' },
                                { id: 'itineraries', label: 'Itineraries' },
                                { id: 'lists', label: 'Lists' },
                            ].map((tab) => (
                                <button
                                    key={tab.id}
                                    onClick={() => handleTabChange(tab.id as 'all' | 'itineraries' | 'lists')}
                                    className={`pb-4 font-medium transition-colors relative
                                        ${activeTab === tab.id
                                            ? 'text-black'
                                            : 'text-gray-500 hover:text-gray-700'
                                        }
                                    `}
                                >
                                    {tab.label}
                                    {activeTab === tab.id && (
                                        <div className="absolute bottom-0 left-0 right-0 h-1 bg-black" />
                                    )}
                                </button>
                            ))}
                        </div>

                        {/* Search Bar */}
                        <form onSubmit={handleSearch} className="relative max-w-2xl">
                            <Search className="absolute left-4 top-1/2 
                            -translate-y-1/2 w-5 h-5 text-gray-400" />
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Search for location or username"
                                className="w-full pl-12 pr-4 py-3 bg-gray-50 border-none rounded-lg 
                                           focus:outline-none focus:ring-2 focus:ring-gray-200 
                                           text-gray-900 placeholder:text-gray-400"
                            />
                        </form>
                    </div>

                    {/* Loading State */}
                    {loading && (
                        <div className="flex items-center justify-center py-20">
                            <div className="w-12 h-12 border-4 border-gray-300 border-t-black 
                                            rounded-full animate-spin" />
                        </div>
                    )}

                    {/* Error State */}
                    {error && !loading && (
                        <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
                            <p className="text-red-600 font-medium">{error}</p>

                            <button
                                onClick={() => setFilters({ ...filters })}
                                className="mt-4 px-6 py-3 bg-black text-white rounded-full 
                           hover:bg-gray-800 transition-colors"
                            >
                                Try Again
                            </button>
                        </div>
                    )}

                    {/* Empty State */}
                    {!loading && !error && posts.length === 0 && (
                        <div className="bg-gray-50 rounded-lg p-12 text-center">
                            <div className="w-16 h-16 bg-gray-200 rounded-full flex items-center 
                                            justify-center mx-auto mb-4">
                                <Plus className="w-8 h-8 text-gray-400" />
                                
                            </div>
                            <h3 className="text-lg font-semibold text-gray-900 mb-2">
                                No posts found
                            </h3>

                            <p className="text-gray-600 mb-6">
                                Be the first to create a guide!
                            </p>

                            <button
                                onClick={() => navigate('/create')}
                                className="px-6 py-3 bg-black text-white font-semibold rounded-full 
                                           hover:bg-gray-800 transition-colors"
                            >
                                Create Your First Guide
                            </button>
                        </div>
                    )}

                    {/* Featured Guides */}
                    {!loading && !error && posts.length > 0 && (
                        <>
                            <div className="grid grid-cols-1 md:grid-cols-2 
                                            lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-8">
                                {posts.map((post) => (
                                    <PostCard
                                        key={post.id}
                                        post={post}
                                        onClick={() => navigate(`/post/${post.id}`)}
                                    />
                                ))}
                            </div>

                            {/* Pagination */}
                            {pagination.totalPages > 1 && (
                                <div className="flex items-center justify-center gap-2">
                                    <button
                                        onClick={() => handlePageChange(pagination.page - 1)}
                                        disabled={pagination.page === 1}
                                        className="px-4 py-2 border border-gray-300 rounded-lg 
                               hover:bg-gray-50 transition-colors disabled:opacity-50 
                               disabled:cursor-not-allowed"
                                    >
                                        Previous
                                    </button>

                                    <div className="flex items-center gap-2">
                                        {Array.from({ length: pagination.totalPages }, (_, i) => i + 1)
                                            .filter((page) => {
                                                return (
                                                    page === 1 ||
                                                    page === pagination.totalPages ||
                                                    Math.abs(page - pagination.page) <= 1
                                                );
                                            })
                                            .map((page, index, array) => {
                                                const prevPage = array[index - 1];
                                                const showEllipsis = prevPage && page - prevPage > 1;

                                                return (
                                                    <div key={page} className="flex items-center gap-2">
                                                        {showEllipsis && <span className="text-gray-400">...</span>}
                                                        <button
                                                            onClick={() => handlePageChange(page)}
                                                            className={`w-10 h-10 rounded-lg font-medium transition-colors
                                         ${page === pagination.page
                                                                    ? 'bg-black text-white'
                                                                    : 'border border-gray-300 hover:bg-gray-50'}`}
                                                        >
                                                            {page}
                                                        </button>
                                                    </div>
                                                );
                                            })}
                                    </div>

                                    <button
                                        onClick={() => handlePageChange(pagination.page + 1)}
                                        disabled={pagination.page === pagination.totalPages}
                                        className="px-4 py-2 border border-gray-300 rounded-lg 
                                                   hover:bg-gray-50 transition-colors 
                                                   disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        Next
                                    </button>
                                </div>
                            )}
                        </>
                    )}
                </div>
            </div>
        </div>
    );
}
