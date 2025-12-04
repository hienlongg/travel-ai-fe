import { useState } from "react";
import Sidebar from "../components/MainComponents/SideBar"; 
import TravelLog from "../components/TravelLogPage/TravelLog";
import MapView from "../components/TravelLogPage/MapView"; 
import { INITIAL_DATA, type LocationItem } from "../../data/TravelLogPage/travelData";

export default function TravelLogPage() {
  const [isSidebarModalOpen, setIsSidebarModalOpen] = useState(false);
  const [locations, setLocations] = useState<LocationItem[]>(INITIAL_DATA);

  // --- LOGIC CRUD ---
  const handleDelete = (id: number) => {
    if (window.confirm("Delete this place?")) setLocations((prev) => prev.filter(item => item.id !== id));
  };
  const handleToggleFavorite = (id: number) => {
    setLocations((prev) => prev.map(l => l.id === id ? { ...l, isFavorite: !l.isFavorite } : l));
  };
  const handleAddImages = (id: number, files: File[]) => {
    const newUrls = files.map(file => URL.createObjectURL(file));
    setLocations((prev) => prev.map((loc) => loc.id === id ? { ...loc, imageUrls: [...loc.imageUrls, ...newUrls] } : loc));
  };
  const handleAddNewLocation = (newItem: LocationItem) => {
    setLocations([...locations, newItem]);
  };

  return (
    <div className="flex h-screen w-full bg-white relative overflow-hidden">
      
      {/* 1. SIDEBAR */}
      <div className="shrink-0 h-full relative z-[2000]">
        <Sidebar onModalChange={setIsSidebarModalOpen} /> 
      </div>

      {/* 2. LIST (Giữa) */}
    
      <div className="flex-1 bg-gray-50 p-6 overflow-y-auto flex justify-center items-start">
         <TravelLog 
            isParentModalOpen={isSidebarModalOpen}
            locations={locations}
            onDelete={handleDelete}
            onToggleFavorite={handleToggleFavorite}
            onAddImages={handleAddImages}
            onAddNewLocation={handleAddNewLocation}
         />
      </div>

      {/* 3. MAP (Phải) */}
    
      <div className="flex-1 h-full relative z-0 min-w-0 bg-gray-100 rounded-4xl  overflow-hidden">
         <MapView locations={locations} />
      </div>

    </div>
  );
}