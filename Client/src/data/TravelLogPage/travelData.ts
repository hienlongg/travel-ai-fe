// src/data/travelData.ts

// 1. IMPORT ẢNH
import independenceImg1 from "@/assets/TravelLog/Independence_Palace/1.webp";
import independenceImg2 from "@/assets/TravelLog/Independence_Palace/2.webp";
import independenceImg3 from "@/assets/TravelLog/Independence_Palace/3.webp";
import independenceImg4 from "@/assets/TravelLog/Independence_Palace/4.webp";
import pizza4psImg1 from "@/assets/TravelLog/Pizza4ps_SaiGonCentre/1.webp";
import pizza4psImg2 from "@/assets/TravelLog/Pizza4ps_SaiGonCentre/2.webp";
import pizza4psImg3 from "@/assets/TravelLog/Pizza4ps_SaiGonCentre/3.webp";
import cathedralImg1 from "@/assets/TravelLog/NotreDameCathedral/1.webp";
import cathedralImg2 from "@/assets/TravelLog/NotreDameCathedral/2.webp";
import cathedralImg3 from "@/assets/TravelLog/NotreDameCathedral/3.webp";
import silverlandImg1 from "@/assets/TravelLog/SilverLand_BenThanh/1.webp";
import silverlandImg2 from "@/assets/TravelLog/SilverLand_BenThanh/2.webp";

// 2. ĐỊNH NGHĨA TYPES (Export để dùng chung)
export type CategoryType = 'Attractions' | 'Restaurants' | 'Stays';

export interface LocationItem {
  id: number;
  name: string;
  category: CategoryType;
  address: string;
  imageUrls: string[];
  isFavorite: boolean;
  lat: number;
  lng: number;
}

// 3. XUẤT DỮ LIỆU GỐC
export const INITIAL_DATA: LocationItem[] = [
  { 
    id: 1, 
    name: "Independence Palace", 
    category: "Attractions", 
    address: "District 1, HCMC", 
    isFavorite: true, 
    imageUrls: [independenceImg1, independenceImg2, independenceImg3, independenceImg4], 
    lat: 10.7778, 
    lng: 106.6953 
  },
  { 
    id: 2, 
    name: "Notre Dame Cathedral", 
    category: "Attractions", 
    address: "District 1, HCMC", 
    isFavorite: false, 
    imageUrls: [cathedralImg1, cathedralImg2, cathedralImg3], 
    lat: 10.7797, 
    lng: 106.6990 
  },
  { 
    id: 3, 
    name: "Pizza 4P's SaiGon Centre", 
    category: "Restaurants", 
    address: "District 1, HCMC", 
    isFavorite: false, 
    imageUrls: [pizza4psImg1, pizza4psImg2, pizza4psImg3], 
    lat: 10.7735, 
    lng: 106.7005 
  },
  { 
    id: 4, 
    name: "Silverland Ben Thanh", 
    category: "Stays", 
    address: "District 1, HCMC", 
    isFavorite: true, 
    imageUrls: [silverlandImg1, silverlandImg2], 
    lat: 10.7725, 
    lng: 106.6960 
  }
];