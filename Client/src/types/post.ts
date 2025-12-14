// Post types matching backend PostModel

export interface LocationData {
    name: string;
    lat?: number;
    lng?: number;
}

export interface AuthorData {
    userId: string;
    email?: string;
    id?: string;  // MongoDB _id as string
    _id?: string; // Alternative field name
}

export interface PlaceItem {
    title: string;
    description: string;
    tips: string[];
    images?: string[];
    location?: LocationData;
}

export interface Post {
    id: string;
    type: 'guide' | 'itinerary';
    title: string;
    description?: string;
    content: string;
    location?: LocationData;
    images: string[];
    tags: string[];
    author: AuthorData;
    likeCount: number;
    views: number;
    isPublished: boolean;
    createdAt: string;
    updatedAt: string;
    isLiked?: boolean;
    isSaved?: boolean;
}

export interface CreatePostRequest {
    type?: 'guide' | 'itinerary';
    title: string;
    description?: string;
    content: string;
    location: LocationData;
    images?: string[];
    tags?: string[];
    isPublished?: boolean;
}

export interface UpdatePostRequest {
    title?: string;
    description?: string;
    content?: string;
    location?: LocationData;
    images?: string[];
    tags?: string[];
    isPublished?: boolean;
}

export interface PostListResponse {
    posts: Post[];
    pagination: {
        page: number;
        limit: number;
        total: number;
        totalPages: number;
    };
}

export interface PostFilters {
    type?: 'guide' | 'itinerary';
    location?: string;
    tags?: string;
    author?: string;
    page?: number;
    limit?: number;
    sort?: 'newest' | 'popular' | 'trending';
}

export interface PostResponse {
    message: string;
    post: Post;
}

export interface LikeResponse {
    message: string;
    likeCount: number;
    isLiked: boolean;
}
