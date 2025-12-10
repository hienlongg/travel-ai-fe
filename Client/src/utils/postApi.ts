// API client for post operations
import type {
    CreatePostRequest,
    UpdatePostRequest,
    Post,
    PostListResponse,
    PostFilters,
    PostResponse,
    LikeResponse,
} from '../types/post';

const API_BASE = import.meta.env.VITE_API_BASE_URL ?? 'http://localhost:5000';

// Create a new post
export async function createPost(data: CreatePostRequest): Promise<Post> {
    const res = await fetch(`${API_BASE}/api/posts/create`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(data),
    });

    if (!res.ok) {
        const error = await res.json().catch(() => ({ message: 'Failed to create post' }));
        throw new Error(error.message || `Request failed with status ${res.status}`);
    }

    const result: PostResponse = await res.json();
    return result.post;
}

// List posts with filters and pagination
export async function listPosts(filters?: PostFilters): Promise<PostListResponse> {
    const params = new URLSearchParams();

    if (filters?.type) params.append('type', filters.type);
    if (filters?.location) params.append('location', filters.location);
    if (filters?.tags) params.append('tags', filters.tags);
    if (filters?.author) params.append('author', filters.author);
    if (filters?.page) params.append('page', filters.page.toString());
    if (filters?.limit) params.append('limit', filters.limit.toString());
    if (filters?.sort) params.append('sort', filters.sort);

    const res = await fetch(`${API_BASE}/api/posts?${params.toString()}`, {
        method: 'GET',
        credentials: 'include',
    });

    if (!res.ok)
        throw new Error(`Failed to list posts: ${res.status}`);

    return await res.json();
}

// Get a single post by ID
export async function getPost(id: string): Promise<Post> {
    const res = await fetch(`${API_BASE}/api/posts/${id}`, {
        method: 'GET',
        credentials: 'include',
    });

    if (!res.ok) {
        const error = await res.json().catch(() => ({ message: 'Post not found' }));
        throw new Error(error.message || `Request failed with status ${res.status}`);
    }

    const result: { post: Post } = await res.json();
    return result.post;
}

// Update a post
export async function updatePost(id: string, data: UpdatePostRequest): Promise<Post> {
    const res = await fetch(`${API_BASE}/api/posts/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify(data),
    });

    if (!res.ok) {
        const error = await res.json().catch(() => ({ message: 'Failed to update post' }));
        throw new Error(error.message || `Request failed with status ${res.status}`);
    }

    const result: PostResponse = await res.json();
    return result.post;
}

// Delete a post
export async function deletePost(id: string): Promise<void> {
    const res = await fetch(`${API_BASE}/api/posts/${id}`, {
        method: 'DELETE',
        credentials: 'include',
    });

    if (!res.ok) {
        const error = await res.json().catch(() => ({ message: 'Failed to delete post' }));
        throw new Error(error.message || `Request failed with status ${res.status}`);
    }
}

// Toggle like on a post
export async function toggleLike(id: string): Promise<LikeResponse> {
    const res = await fetch(`${API_BASE}/api/posts/${id}/like`, {
        method: 'POST',
        credentials: 'include',
    });

    if (!res.ok) {
        const error = await res.json().catch(() => ({ message: 'Failed to toggle like' }));
        throw new Error(error.message || `Request failed with status ${res.status}`);
    }

    return await res.json();
}

// Get posts by a specific user
export async function getUserPosts(userId: string, page = 1, limit = 10): Promise<PostListResponse> {
    const res = await fetch(`${API_BASE}/api/posts/user/${userId}?page=${page}&limit=${limit}`, {
        method: 'GET',
        credentials: 'include',
    });

    if (!res.ok)
        throw new Error(`Failed to get user posts: ${res.status}`);

    return await res.json();
}
