import React, { useState, type MouseEvent } from "react";
import type { LocationItem } from "../../../data/TravelLogPage/travelData";
import LocationCard from "./LocationCard";

const SECTIONS = [
  { id: "favorites", label: "Favorites", icon: "❤️" },
  { id: "all", label: "All places", icon: "📍" },
];

interface TravelLogProps {
  isParentModalOpen?: boolean;
  locations: LocationItem[];
  onDelete: (id: number) => void;
  onToggleFavorite: (id: number) => void;
  onAddImages: (id: number, files: File[]) => void;

  // Phase 3: call backend to add a visited place by name
  onAddVisitedByName: (name: string) => Promise<void> | void;

  loading?: boolean;
  visitedCount?: number;
}

/**
 * TravelLog container:
 * - header + search + tabs
 * - feed list using LocationCard
 * - add-place modal (only name now)
 * - fullscreen image lightbox
 */
const TravelLog: React.FC<TravelLogProps> = ({
  isParentModalOpen = false,
  locations,
  onDelete,
  onToggleFavorite,
  onAddImages,
  onAddVisitedByName,
  loading = false,
  visitedCount,
}) => {
  const [activeSection, setActiveSection] = useState<"favorites" | "all">(
    "favorites"
  );
  const [searchQuery, setSearchQuery] = useState("");

  // Add-place modal
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newName, setNewName] = useState("");

  // Image lightbox
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxImages, setLightboxImages] = useState<string[]>([]);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const shouldHideFixedElements = isModalOpen || isParentModalOpen;

  // ---------- lightbox handlers ----------
  const openLightbox = (images: string[], index: number) => {
    setLightboxImages(images);
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  const closeLightbox = () => setLightboxOpen(false);

  const nextLightboxImage = (e: MouseEvent) => {
    e.stopPropagation();
    setLightboxIndex((prev) =>
      prev === lightboxImages.length - 1 ? 0 : prev + 1
    );
  };

  const prevLightboxImage = (e: MouseEvent) => {
    e.stopPropagation();
    setLightboxIndex((prev) =>
      prev === 0 ? lightboxImages.length - 1 : prev - 1
    );
  };

  // ---------- data helpers ----------
  const getSectionData = (sectionId: "favorites" | "all") => {
    const q = searchQuery.toLowerCase();
    const filtered = locations.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.address.toLowerCase().includes(q)
    );

    if (sectionId === "favorites") {
      return filtered.filter((l) => l.isFavorite);
    }
    return filtered;
  };

  const scrollToSection = (id: "favorites" | "all") => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  // ---------- add-place modal ----------
  const handleSaveNewLocation = async () => {
    const trimmed = newName.trim();
    if (!trimmed) return;
    await onAddVisitedByName(trimmed);
    handleCloseModal();
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setNewName("");
  };

  // ---------- render ----------
  return (
    <div className="h-full flex flex-col relative">
      {/* HEADER */}
      <div
        className={`${shouldHideFixedElements ? "absolute z-0" : "sticky z-50"
          } top-0 bg-white/95 backdrop-blur-md pt-4 shadow-sm border-b border-gray-100 transition-all`}
      >
        <div className="px-4 sm:px-8 mx-auto">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
            <h1 className="text-xl font-bold flex items-center gap-2 cursor-pointer">
              Travel Log
              {typeof visitedCount === "number" && (
                <span className="text-xs font-normal text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                  {visitedCount} places
                </span>
              )}
              {loading && (
                <span className="text-xs text-gray-400">Loading...</span>
              )}
            </h1>

            {/* Search box */}
            <div className="flex items-center bg-gray-100 rounded-full px-4 py-2.5 w-full sm:w-80 transition-all focus-within:bg-white focus-within:shadow-md border border-transparent focus-within:border-gray-200">
              <svg
                className="w-5 h-5 text-gray-500 mr-2"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
              <input
                type="text"
                placeholder="Search..."
                className="bg-transparent w-full focus:outline-none text-gray-700"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="text-gray-400 hover:text-gray-600"
                >
                  ✕
                </button>
              )}
            </div>
          </div>

          {/* Tabs: Favorites / All */}
          <div className="flex gap-2 overflow-x-auto pb-3 scrollbar-hide">
            {SECTIONS.map((sec) => (
              <button
                key={sec.id}
                onClick={() =>
                  scrollToSection(sec.id as "favorites" | "all")
                }
                className={`px-5 py-2 rounded-full text-sm font-bold whitespace-nowrap border flex items-center gap-2 transition-all ${activeSection === sec.id
                    ? "bg-black text-white border-black scale-90 shadow-md"
                    : "bg-white text-gray-600 border-gray-200 hover:bg-gray-50"
                  }`}
              >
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
            const data = getSectionData(section.id as "favorites" | "all");
            if (searchQuery && data.length === 0) return null;

            return (
              <section
                key={section.id}
                id={section.id}
                className="scroll-mt-40"
              >
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                  {section.label}
                  <span className="text-sm font-normal text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                    {data.length}
                  </span>
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  {data.map((loc) => (
                    <LocationCard
                      key={loc.id}
                      item={loc}
                      onDelete={onDelete}
                      onAddImages={onAddImages}
                      onImageClick={openLightbox}
                      onToggleFavorite={onToggleFavorite}
                    />
                  ))}

                  {section.id === "favorites" &&
                    data.length === 0 &&
                    !searchQuery && (
                      <div className="col-span-full py-8 text-center text-gray-400 border-2 border-dashed border-gray-100 rounded-2xl">
                        <p>No favorites yet.</p>
                      </div>
                    )}
                </div>
              </section>
            );
          })}

          {searchQuery &&
            locations.filter((l) =>
              l.name.toLowerCase().includes(searchQuery.toLowerCase())
            ).length === 0 && (
              <div className="text-center text-gray-500 py-10">
                No results found.
              </div>
            )}
        </div>
      </div>

      {/* FLOATING ADD BUTTON */}
      <div
        className={`${shouldHideFixedElements ? "absolute z-0" : "absolute z-[100]"
          } bottom-8 w-full flex justify-end px-8 pointer-events-none transition-all`}
      >
        <button
          onClick={() => {
            setNewName("");
            setIsModalOpen(true);
          }}
          className="w-14 h-14 bg-black text-white rounded-full shadow-2xl flex items-center justify-center transition-all hover:scale-110 active:scale-95 border border-black hover:bg-white hover:text-black pointer-events-auto"
          title="Add visited place"
        >
          <svg
            className="w-8 h-8"
            fill="none"
            stroke="currentColor"
            strokeWidth={2.5}
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 4.5v15m7.5-7.5h-15"
            />
          </svg>
        </button>
      </div>

      {/* LIGHTBOX MODAL */}
      {lightboxOpen && (
        <div
          className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center backdrop-blur-sm animate-fade-in"
          onClick={closeLightbox}
        >
          <button
            onClick={closeLightbox}
            className="absolute top-5 right-5 text-white/70 hover:text-white z-50 p-2"
          >
            <svg
              className="w-8 h-8"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>

          <div className="relative w-full h-full flex items-center justify-center p-4">
            <img
              src={lightboxImages[lightboxIndex]}
              alt="Full"
              className="max-w-full max-h-full object-contain rounded shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            />

            {lightboxImages.length > 1 && (
              <>
                <button
                  onClick={prevLightboxImage}
                  className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 text-white p-3 rounded-full backdrop-blur-md"
                >
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M15 19l-7-7 7-7"
                    />
                  </svg>
                </button>

                <button
                  onClick={nextLightboxImage}
                  className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/10 hover:bg-white/20 text-white p-3 rounded-full backdrop-blur-md"
                >
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {/* ADD PLACE MODAL */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg p-6 space-y-4">
            <h2 className="text-xl font-bold">Add visited place</h2>

            <input
              type="text"
              className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="Type the place name you have visited..."
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
            />

            <div className="flex gap-3 justify-end mt-4">
              <button
                onClick={handleCloseModal}
                className="px-5 py-2 text-gray-600 hover:bg-gray-100 rounded-lg"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveNewLocation}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg font-bold hover:bg-blue-700 shadow-lg shadow-blue-200"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default TravelLog;
