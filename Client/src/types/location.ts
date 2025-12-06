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
