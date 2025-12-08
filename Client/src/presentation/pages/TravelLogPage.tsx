import { useState, useEffect } from "react";
import Sidebar from "../components/Common/SideBar";
import TravelLog from "../components/TravelLogPage/TravelLog";
import MapView from "../components/TravelLogPage/MapView";
import { INITIAL_DATA, type LocationItem } from "../../data/TravelLogPage/travelData";

export default function TravelLogPage() {
  const [isSidebarModalOpen, setIsSidebarModalOpen] = useState(false);
  const [locations, setLocations] = useState<LocationItem[]>(INITIAL_DATA);

  // Mobile state
  const [mobileView, setMobileView] = useState<'list' | 'map' | 'menu'>('list');
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
      if (window.innerWidth >= 768) {
        setMobileView('list'); // Reset active view logic if needed
      }
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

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
    <div className="flex h-screen w-full bg-white relative overflow-hidden flex-col md:flex-row">

      {/* 1. SIDEBAR - Desktop */}
      <div className="shrink-0 h-full relative z-[2000] hidden md:block">
        <Sidebar onModalChange={setIsSidebarModalOpen} />
      </div>

       {/* MOBILE SIDEBAR OVERLAY */}
       {isMobile && mobileView === 'menu' && (
        <div 
          className="fixed inset-0 z-[4000] bg-black/50 backdrop-blur-sm transition-opacity"
          onClick={() => setMobileView('list')}
        >
          <div 
            className="w-64 h-full bg-white shadow-2xl animate-in slide-in-from-left duration-300"
            onClick={(e) => e.stopPropagation()}
          >
            <Sidebar onModalChange={setIsSidebarModalOpen} />
          </div>
        </div>
      )}

      {/* 2. LIST (Giữa) */}
      <div className={`${mobileView === 'list' || mobileView === 'menu' ? 'flex' : 'hidden'} md:flex flex-1 bg-gray-50 p-6 overflow-y-auto justify-center items-start`}>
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
      <div className={`${mobileView === 'map' ? 'block' : 'hidden'} md:block flex-1 h-full relative z-0 min-w-0 bg-gray-100 rounded-none md:rounded-4xl overflow-hidden`}>
        <MapView locations={locations} />
      </div>

      {/* MOBILE TOGGLE CONTROL */}
      <div className="md:hidden absolute bottom-6 left-1/2 -translate-x-1/2 z-[3000] flex bg-white/90 backdrop-blur-md p-1.5 rounded-full shadow-xl border border-gray-200 gap-1">
        <button
          onClick={() => setMobileView('menu')}
          className={`px-4 py-2.5 rounded-full text-sm font-semibold transition-all ${
            mobileView === 'menu' 
              ? 'bg-slate-900 text-white shadow-md' 
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          Menu
        </button>
        <button
          onClick={() => setMobileView('list')}
          className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all ${
            mobileView === 'list' 
              ? 'bg-slate-900 text-white shadow-md' 
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          List
        </button>
        <button
          onClick={() => setMobileView('map')}
          className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all ${
            mobileView === 'map' 
              ? 'bg-slate-900 text-white shadow-md' 
              : 'text-slate-600 hover:bg-slate-100'
          }`}
        >
          Map
        </button>
      </div>

    </div>
  );
}