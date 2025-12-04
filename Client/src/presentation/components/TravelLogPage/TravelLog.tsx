import React, { useState, useRef, type ChangeEvent, type MouseEvent } from 'react';
import { type LocationItem, type CategoryType } from '../../../data/TravelLogPage/travelData'; // Import Data Type

const SECTIONS = [
    { id: 'favorites', label: 'Favorites', icon: '❤️' },
    { id: 'restaurants', label: 'Restaurants', icon: '🍴' },
    { id: 'stays', label: 'Stays', icon: '🛏️' },
    { id: 'attractions', label: 'Locations', icon: '📍' },
];

// --- CARD COMPONENT ---
interface CardProps {
  item: LocationItem;
  onToggleFavorite: (id: number) => void;
  onDelete: (id: number) => void;
  onAddImages: (id: number, files: File[]) => void;
  onImageClick: (images: string[], index: number) => void;
}

const LocationCard: React.FC<CardProps> = ({ item, onToggleFavorite, onDelete, onAddImages, onImageClick }) => {
  const [currentImgIndex, setCurrentImgIndex] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null); 

  const nextImage = (e: MouseEvent) => { e.stopPropagation(); setCurrentImgIndex((prev) => (prev === item.imageUrls.length - 1 ? 0 : prev + 1)); };
  const prevImage = (e: MouseEvent) => { e.stopPropagation(); setCurrentImgIndex((prev) => (prev === 0 ? item.imageUrls.length - 1 : prev - 1)); };
  const handleMainImageClick = (e: MouseEvent) => { e.stopPropagation(); onImageClick(item.imageUrls, currentImgIndex); };
  const handlePlusClick = (e: MouseEvent) => { e.stopPropagation(); fileInputRef.current?.click(); };
  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => { if (e.target.files) onAddImages(item.id, Array.from(e.target.files)); };

  return (
    <div className="group flex flex-col gap-3 cursor-pointer w-full">
      <input type="file" multiple accept="image/*" ref={fileInputRef} onChange={handleFileChange} className="hidden" />
      <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-gray-100 transform-gpu isolate">
        <img src={item.imageUrls[currentImgIndex]} alt={item.name} onClick={handleMainImageClick} className="w-full h-full object-cover transition-transform duration-700 hover:scale-105 cursor-zoom-in z-0" />
        <div className="absolute inset-0 rounded-2xl border border-black/10 pointer-events-none z-50"></div>
        <div className="absolute top-3 right-3 flex gap-2 z-[60] opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            <button onClick={(e) => { e.stopPropagation(); onToggleFavorite(item.id); }} className={`w-10 h-10 rounded-full flex items-center justify-center backdrop-blur-md shadow-sm transition-colors ${item.isFavorite ? 'bg-red-500 text-white' : 'bg-white/90 text-gray-700 hover:bg-white'}`}><svg className="w-5 h-5" fill={item.isFavorite ? "currentColor" : "none"} stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg></button>
            <button onClick={handlePlusClick} className="w-10 h-10 rounded-full bg-white/90 text-gray-700 flex items-center justify-center hover:bg-white backdrop-blur-md shadow-sm transition-colors"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" /></svg></button>
            <button onClick={(e) => { e.stopPropagation(); onDelete(item.id); }} className="w-10 h-10 rounded-full bg-white/90 text-gray-700 flex items-center justify-center hover:bg-red-500 hover:text-white backdrop-blur-md shadow-sm transition-colors"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" /></svg></button>
        </div>
        {item.imageUrls.length > 1 && (<><button onClick={prevImage} 
        className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 bg-white/90 hover:bg-white rounded-full shadow-md flex items-center justify-center opacity-0 group-hover:opacity-100 
        transition-opacity z-[60] text-gray-800"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" /></svg></button><button onClick={nextImage} className="absolute right-3 
        top-1/2 -translate-y-1/2 w-9 h-9 bg-white/90 hover:bg-white rounded-full shadow-md flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity z-[60] text-gray-800"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 5l7 7-7 7" /></svg></button><div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-1.5 z-[60] p-1 rounded-full">{item.imageUrls.map((_, idx) => (<div key={idx} className={`w-1.5 h-1.5 rounded-full shadow-sm transition-all 
        ${idx === currentImgIndex ? 'bg-white scale-125' : 'bg-white/50'}`}></div>))}</div></>)}
      </div>
      <div className="px-1"><h3 className="font-bold text-gray-900 text-lg leading-snug">{item.name}</h3><div className="text-gray-500 text-base mt-0.5 font-medium">{item.category}</div><div className="text-gray-400 text-sm truncate">{item.address}</div></div>
    </div>
  );
};

// --- MAIN COMPONENT ---
interface TravelLogProps {
  isParentModalOpen?: boolean;
  locations: LocationItem[];
  onDelete: (id: number) => void;
  onToggleFavorite: (id: number) => void;
  onAddImages: (id: number, files: File[]) => void;
  onAddNewLocation: (item: LocationItem) => void;
}

const TravelLog: React.FC<TravelLogProps> = ({ 
    isParentModalOpen = false, locations, onDelete, onToggleFavorite, onAddImages, onAddNewLocation
}) => {
  const [activeSection, setActiveSection] = useState('favorites');
  const [searchQuery, setSearchQuery] = useState("");
  
  // Modal Local States
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newName, setNewName] = useState("");
  const [newCategory, setNewCategory] = useState<CategoryType>("Attractions");
  const [newImageFiles, setNewImageFiles] = useState<File[]>([]);
  const [previewUrls, setPreviewUrls] = useState<string[]>([]);
  
  // Lightbox States
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxImages, setLightboxImages] = useState<string[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const shouldHideFixedElements = isModalOpen || isParentModalOpen;

  const openLightbox = (images: string[], index: number) => { setLightboxImages(images); setLightboxIndex(index); setLightboxOpen(true); };
  const closeLightbox = () => setLightboxOpen(false);
  const nextLightboxImage = (e: MouseEvent) => { e.stopPropagation(); setLightboxIndex((prev) => (prev === lightboxImages.length - 1 ? 0 : prev + 1)); };
  const prevLightboxImage = (e: MouseEvent) => { e.stopPropagation(); setLightboxIndex((prev) => (prev === 0 ? lightboxImages.length - 1 : prev - 1)); };
  
  const getSectionData = (sectionId: string) => {
    const filteredBySearch = locations.filter(item => item.name.toLowerCase().includes(searchQuery.toLowerCase()) || item.address.toLowerCase().includes(searchQuery.toLowerCase()));
    switch (sectionId) {
        case 'favorites': return filteredBySearch.filter(l => l.isFavorite);
        case 'restaurants': return filteredBySearch.filter(l => l.category === 'Restaurants');
        case 'stays': return filteredBySearch.filter(l => l.category === 'Stays');
        case 'attractions': return filteredBySearch.filter(l => l.category === 'Attractions');
        default: return [];
    }
  };

  const scrollToSection = (id: string) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) element.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
  
  const handleSaveNewLocation = () => { 
      if (!newName.trim() || previewUrls.length === 0) return; 
      const newItem: LocationItem = { 
          id: Date.now(), name: newName, category: newCategory, address: "New Location", imageUrls: previewUrls, isFavorite: false, 
          lat: 10.7769, lng: 106.7009 // Default coords
      }; 
      onAddNewLocation(newItem); 
      handleCloseModal(); 
  };
  
  const handleCloseModal = () => { setIsModalOpen(false); setNewName(""); setPreviewUrls([]); setNewImageFiles([]); };
  const handleModalFileChange = (e: ChangeEvent<HTMLInputElement>) => { if (e.target.files) { const files = Array.from(e.target.files); setNewImageFiles(files); setPreviewUrls(files.map(file => URL.createObjectURL(file))); } };

  return (
    <div className="h-full flex flex-col relative">
      {/* HEADER */}
      <div className={`${shouldHideFixedElements ? 'absolute z-0' : 'sticky z-50'} top-0 bg-white/95 backdrop-blur-md pt-4 shadow-sm border-b border-gray-100 transition-all`}>
        <div className="px-4 sm:px-8 mx-auto">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
                <h1 className="text-xl font-bold flex items-center gap-1 cursor-pointer">Travel Log</h1>
                <div className="flex items-center bg-gray-100 rounded-full px-4 py-2.5 w-full sm:w-80 transition-all focus-within:bg-white focus-within:shadow-md border border-transparent focus-within:border-gray-200">
                    <svg className="w-5 h-5 text-gray-500 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
                    <input type="text" placeholder="Search..." className="bg-transparent w-full focus:outline-none text-gray-700" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} />
                    {searchQuery && <button onClick={() => setSearchQuery('')} className="text-gray-400 hover:text-gray-600">✕</button>}
                </div>
            </div>
            <div className="flex gap-2 overflow-x-auto pb-3 scrollbar-hide">
                {SECTIONS.map((sec) => (
                    <button key={sec.id} onClick={() => scrollToSection(sec.id)} className={`px-5 py-2 rounded-full text-sm font-bold whitespace-nowrap border flex items-center gap-2 transition-all ${activeSection === sec.id ? 'bg-black text-white border-black scale-90 shadow-md' : 'bg-white text-gray-600 border-gray-200 hover:bg-gray-50'}`}>
                        <span>{sec.icon}</span> {sec.label}
                    </button>
                ))}
            </div>
        </div>
      </div>

      {/* FEED CONTENT */}
      <div className="flex-1 overflow-y-auto scrollbar-hide">
        <div className="px-4 sm:px-8 mx-auto pt-6 space-y-10 pb-20">
            {SECTIONS.map((section) => {
                const data = getSectionData(section.id);
                if (searchQuery && data.length === 0) return null;
                return (
                    <section key={section.id} id={section.id} className="scroll-mt-40">
                        <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">{section.label} <span className="text-sm font-normal text-gray-500 bg-gray-100 px-2 py-1 rounded-full">{data.length}</span></h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            {data.map((loc) => (
                              <LocationCard key={loc.id} item={loc} onDelete={onDelete} onAddImages={onAddImages} onImageClick={openLightbox} onToggleFavorite={onToggleFavorite} />
                            ))}
                            {section.id === 'favorites' && data.length === 0 && !searchQuery && <div className="col-span-full py-8 text-center text-gray-400 border-2 border-dashed border-gray-100 rounded-2xl"><p>No favorites yet.</p></div>}
                        </div>
                    </section>
                );
            })}
            {searchQuery && locations.filter(l => l.name.toLowerCase().includes(searchQuery.toLowerCase())).length === 0 && <div className="text-center text-gray-500 py-10">No results found.</div>}
        </div>
      </div>

      {/* FLOATING BTN */}
      <div className={`${shouldHideFixedElements ? 'absolute z-0' : 'absolute z-[100]'} bottom-8 w-full flex justify-end px-8 pointer-events-none transition-all`}>
        <button onClick={() => { setNewName(""); setPreviewUrls([]); setNewImageFiles([]); setIsModalOpen(true); }} className="w-14 h-14 bg-black text-white rounded-full shadow-2xl flex items-center justify-center transition-all hover:scale-110 active:scale-95 border border-black hover:bg-white hover:text-black pointer-events-auto" title="Add New Place">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" strokeWidth={2.5} viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M12 4.5v15m7.5-7.5h-15" /></svg>
        </button>
      </div>

      {/* MODALS */}
      {lightboxOpen && (
        <div className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center backdrop-blur-sm animate-fade-in" onClick={closeLightbox}>
           <button onClick={closeLightbox} className="absolute top-5 right-5 text-white/70 hover:text-white z-50 p-2"><svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg></button>
           <div className="relative w-full h-full flex items-center justify-center p-4">
              <img src={lightboxImages[lightboxIndex]} alt="Full" className="max-w-full max-h-full object-contain rounded shadow-2xl" onClick={(e) => e.stopPropagation()} />
              {lightboxImages.length > 1 && (<><button onClick={prevLightboxImage} className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 text-white p-3 rounded-full backdrop-blur-md"><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" /></svg></button><button onClick={nextLightboxImage} className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 text-white p-3 rounded-full backdrop-blur-md"><svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg></button></>)}
           </div>
        </div>
      )}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg p-6 space-y-4">
            <h2 className="text-xl font-bold">Add New Place</h2>
            <input type="text" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none" placeholder="Place Name..." value={newName} onChange={(e) => setNewName(e.target.value)} />
            <div className="flex gap-2">{(['Attractions', 'Restaurants', 'Stays'] as CategoryType[]).map((type) => (<button key={type} onClick={() => setNewCategory(type)} className={`flex-1 py-2 rounded-lg border text-sm font-medium transition ${newCategory === type ? 'border-blue-600 bg-blue-50 text-blue-700' : 'border-gray-200 text-gray-500'}`}>{type}</button>))}</div>
            <div className="border-2 border-dashed border-gray-300 rounded-xl p-4 text-center relative min-h-[120px] flex items-center justify-center hover:bg-gray-50 transition"><input type="file" multiple accept="image/*" onChange={handleModalFileChange} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />{previewUrls.length > 0 ? <div className="flex gap-2 overflow-x-auto w-full">{previewUrls.map((url, i) => <img key={i} src={url} className="h-16 w-16 object-cover rounded-lg border border-gray-200" />)}</div> : <span className="text-gray-400">Click to upload photos</span>}</div>
            <div className="flex gap-3 justify-end mt-4"><button onClick={handleCloseModal} className="px-5 py-2 text-gray-600 hover:bg-gray-100 rounded-lg">Cancel</button><button onClick={handleSaveNewLocation} className="px-6 py-2 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700 shadow-lg shadow-blue-200">Save</button></div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TravelLog;