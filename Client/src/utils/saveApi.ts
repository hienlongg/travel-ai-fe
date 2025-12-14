import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';

// Save API Client - Handle saving / unsaving posts and locations

// ============= POST SAVE ENDPOINTS =============

// Toggle save status for a post
export async function toggleSavePost(postId: string): Promise<{ isSaved: boolean; message: string }> {
    console.log('toggleSavePost called with postId:', postId);

    try {
        const url = `${API_BASE_URL}/api/posts/${postId}/save`;
        console.log('Making POST request to:', url);

        const response = await axios.post(
            url,
            {},
            { withCredentials: true }
        );

        console.log('Response status:', response.status);
        console.log('Response data:', response.data);

        return {
            isSaved: response.data.isSaved,
            message: response.data.message,
        };
    } catch (error: any) {
        console.error('Error in toggleSavePost:', error);
        console.error('Error response:', error.response);
        console.error('Error message:', error.message);
        throw new Error(error.response?.data?.message || 'Failed to toggle save');
    }
}

// Get user's saved posts
export async function getSavedPosts(params?: {
    page?: number;
    limit?: number;
}): Promise<{
    posts: any[];
    pagination: {
        page: number;
        limit: number;
        total: number;
        totalPages: number;
    };
}> {
    try {
        const queryParams = new URLSearchParams();
        if (params?.page) queryParams.append('page', params.page.toString());
        if (params?.limit) queryParams.append('limit', params.limit.toString());

        const response = await axios.get(
            `${API_BASE_URL}/api/posts/saved?${queryParams.toString()}`,
            { withCredentials: true }
        );

        return response.data;
    } catch (error: any) {
        console.error('Error getting saved posts:', error);
        throw new Error(error.response?.data?.message || 'Failed to get saved posts');
    }
}

// ============= LOCATION SAVE ENDPOINTS =============

export interface SaveLocationData {
    name: string;
    address?: string;
    lat?: number;
    lng?: number;
    description?: string;
    imageUrl?: string;
}

// Toggle save status for a location
export async function toggleSaveLocation(locationData: SaveLocationData): Promise<{
    isSaved: boolean;
    message: string;
}> {
    try {
        const response = await axios.post(
            `${API_BASE_URL}/api/travel-log/save`,
            locationData,
            { withCredentials: true }
        );

        return {
            isSaved: response.data.isSaved,
            message: response.data.message,
        };
    } catch (error: any) {
        console.error('Error toggling save location:', error);
        throw new Error(error.response?.data?.error || 'Failed to toggle save location');
    }
}

// Get user's saved locations
export async function getSavedLocations(params?: {
    page?: number;
    limit?: number;
}): Promise<{
    locations: any[];
    pagination: {
        page: number;
        limit: number;
        total: number;
        totalPages: number;
    };
}> {
    try {
        const queryParams = new URLSearchParams();
        if (params?.page) queryParams.append('page', params.page.toString());
        if (params?.limit) queryParams.append('limit', params.limit.toString());

        const response = await axios.get(
            `${API_BASE_URL}/api/travel-log/saved?${queryParams.toString()}`,
            { withCredentials: true }
        );

        return {
            locations: response.data.locations,
            pagination: response.data.pagination,
        };
    } catch (error: any) {
        console.error('Error getting saved locations:', error);
        throw new Error(error.response?.data?.error || 'Failed to get saved locations');
    }
}

/*
- Check if a post is saved (helper function)
- Uses the new / saved - status endpoint for better performance
*/
export async function isPostSaved(postId: string): Promise<boolean> {
    try {
        const response = await axios.get(
            `${API_BASE_URL}/api/posts/${postId}/saved-status`,
            { withCredentials: true }
        );
        return response.data.isSaved;
    } catch (error) {
        console.error('Error checking if post is saved:', error);
        return false;
    }
}

/*
- Check if a location is saved (helper function)
- Uses the new / saved-status endpoint for better performance
*/
export async function isLocationSaved(locationName: string): Promise<boolean> {
    try {
        const response = await axios.post(
            `${API_BASE_URL}/api/travel-log/saved-status`,
            { name: locationName },
            { withCredentials: true }
        );
        return response.data.isSaved;
    } catch (error) {
        console.error('Error checking if location is saved:', error);
        return false;
    }
}
