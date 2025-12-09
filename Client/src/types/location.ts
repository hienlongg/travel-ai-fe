export interface SuggestedLocation {
  name: string;
  address: string;
  lat: number;
  lng: number;
  category?: string;
  description?: string;
  imageUrl?: string;
}
export interface BackendLocation {
  TenDiaDanh: string;
  DiaChi: string;
  NoiDung: string;
  ImageURL: string;
  DichVu: string;
  ThongTinLienHe: string;
  DanhGia: string;
}

export interface ChatResponse {
  success: boolean;
  response: string;
  locations?: BackendLocation[];
  metadata?: {
    visited_count: number;
    allow_revisit: boolean;
  };
}

export interface TravelLogLocation {
  slug: string;
  name: string;
  address: string;
  lat: number;
  lng: number;
  description?: string | null;
  imageUrl?: string | null;
  source: string;
  visitedAt?: string;
  notes?: string;
}

export interface TravelLogGetResponse {
  success: boolean;
  userId?: string;
  visitedCount: number;
  locations: TravelLogLocation[];
}

export interface TravelLogAddVisitedResponse {
  success: boolean;
  location?: TravelLogLocation;
  visitedCount?: number;
  error?: string;
}

export interface LocationItem {
  id: number;
  name: string;
  address: string;
  imageUrls: string[];
  isFavorite: boolean;
  lat: number;
  lng: number;
  slug?: string;
  notes?: string;
}