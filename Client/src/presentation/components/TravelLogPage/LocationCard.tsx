import React, {
  useRef,
  useState,
  type ChangeEvent,
  type MouseEvent,
} from "react";
import type { LocationItem } from "../../../types/location";

interface LocationCardProps {
  item: LocationItem;
  onToggleFavorite: (id: number) => void;
  onDelete: (id: number) => void;
  onAddImages: (id: number, files: File[]) => void;
  onImageClick: (images: string[], index: number) => void;
  onUpdateNotes: (id: number, notes: string) => void;
}

/*
- Single location card in the Travel Log feed
- Handles local image carousel + upload + favorite toggle + notes
*/
const LocationCard: React.FC<LocationCardProps> = ({
  item,
  onToggleFavorite,
  onDelete,
  onAddImages,
  onImageClick,
  onUpdateNotes,
}) => {
  const [currentImgIndex, setCurrentImgIndex] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Notes modal state
  const [isNotesModalOpen, setIsNotesModalOpen] = useState(false);
  const [notesText, setNotesText] = useState(item.notes || "");

  const nextImage = (e: MouseEvent) => {
    e.stopPropagation();
    setCurrentImgIndex((prev) =>
      prev === item.imageUrls.length - 1 ? 0 : prev + 1
    );
  };

  const prevImage = (e: MouseEvent) => {
    e.stopPropagation();
    setCurrentImgIndex((prev) =>
      prev === 0 ? item.imageUrls.length - 1 : prev - 1
    );
  };

  const handleMainImageClick = (e: MouseEvent) => {
    e.stopPropagation();
    onImageClick(item.imageUrls, currentImgIndex);
  };

  const handlePlusClick = (e: MouseEvent) => {
    e.stopPropagation();
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;
    onAddImages(item.id, Array.from(e.target.files));
  };

  return (
    <div className="group flex flex-col gap-3 cursor-pointer w-full">
      {/* Hidden file input for extra images */}
      <input
        type="file"
        multiple
        accept="image/*"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
      />

      {/* Image section */}
      <div
        className="relative aspect-[4/3] rounded-2xl 
                      overflow-hidden bg-gray-100 
                      transform-gpu isolate"
      >
        <img
          src={item.imageUrls[currentImgIndex]}
          alt={item.name}
          onClick={handleMainImageClick}
          className="w-full h-full object-cover transition-transform 
                    duration-700 hover:scale-105 cursor-zoom-in z-0"
        />

        <div
          className="absolute inset-0 rounded-2xl 
                        border border-black/10 
                        pointer-events-none z-50"
        />

        {/* Top-right actions */}
        <div
          className="absolute top-3 right-3 flex gap-2 z-[60] 
                        opacity-0 group-hover:opacity-100 
                        transition-opacity duration-200"
        >
          {/* Favorite toggle - Now uses backend save API */}
          <button
            onClick={async (e) => {
              e.stopPropagation();
              try {
                console.log("Saving location:", item.name);
                const { toggleSaveLocation } = await import(
                  "../../../utils/saveApi"
                );
                const result = await toggleSaveLocation({
                  name: item.name,
                  address: item.address,
                  lat: item.lat,
                  lng: item.lng,
                  description: item.notes,
                  imageUrl: item.imageUrls[0],
                });
                console.log("Location save result:", result);
                // Update local state after successful save
                onToggleFavorite(item.id);
              } catch (error) {
                console.error("Failed to save location:", error);
                alert("Failed to save location. Please try again.");
              }
            }}
            className={`w-10 h-10 rounded-full flex items-center 
                        justify-center backdrop-blur-md shadow-sm 
                        transition-colors 
                        ${
                          item.isFavorite
                            ? "bg-red-500 text-white"
                            : "bg-white/90 text-gray-700 hover:bg-white"
                        }`}
          >
            <svg
              className="w-5 h-5"
              fill={item.isFavorite ? "currentColor" : "none"}
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
              />
            </svg>
          </button>

          {/* Add more photos */}
          <button
            onClick={handlePlusClick}
            className="w-10 h-10 rounded-full bg-white/90 
                       text-gray-700 flex items-center 
                       justify-center hover:bg-white 
                       backdrop-blur-md shadow-sm transition-colors"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 4v16m8-8H4"
              />
            </svg>
          </button>

          {/* Delete */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDelete(item.id);
            }}
            className="w-10 h-10 rounded-full bg-white/90 
                       text-gray-700 flex items-center 
                       justify-center hover:bg-red-500 
                       hover:text-white backdrop-blur-md 
                       shadow-sm transition-colors"
          >
            <svg
              className="w-5 h-5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
              />
            </svg>
          </button>
        </div>

        {/* Image carousel controls */}
        {item.imageUrls.length > 1 && (
          <>
            <button
              onClick={prevImage}
              className="absolute left-3 top-1/2 -translate-y-1/2 
                         w-9 h-9 bg-white/90 hover:bg-white rounded-full 
                         shadow-md flex items-center justify-center 
                         opacity-0 group-hover:opacity-100 
                         transition-opacity z-[60] text-gray-800"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.5}
                  d="M15 19l-7-7 7-7"
                />
              </svg>
            </button>

            <button
              onClick={nextImage}
              className="absolute right-3 top-1/2 -translate-y-1/2 
                         w-9 h-9 bg-white/90 hover:bg-white rounded-full 
                         shadow-md flex items-center justify-center 
                         opacity-0 group-hover:opacity-100 
                         transition-opacity z-[60] text-gray-800"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.5}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </button>

            <div
              className="absolute bottom-4 left-1/2 -translate-x-1/2 
                            flex gap-1.5 z-[60] p-1 rounded-full"
            >
              {item.imageUrls.map((_, idx) => (
                <div
                  key={idx}
                  className={`w-1.5 h-1.5 rounded-full shadow-sm transition-all ${
                    idx === currentImgIndex
                      ? "bg-white scale-125"
                      : "bg-white/50"
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {/* Text section */}
      <div className="px-1">
        <h3 className="font-bold text-gray-900 text-lg leading-snug">
          {item.name}
        </h3>
        <div className="text-gray-400 text-sm truncate">{item.address}</div>

        {/* Notes section */}
        {item.notes && (
          <div
            className="mt-2 text-sm text-gray-600 italic 
                          bg-gray-50 p-2 rounded-lg 
                          border border-gray-100"
          >
            "{item.notes}"
          </div>
        )}

        {/* Add/Edit notes button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            setNotesText(item.notes || "");
            setIsNotesModalOpen(true);
          }}
          className="mt-2 text-xs text-gray-500 
                     hover:text-gray-700 flex items-center 
                     gap-1 transition-colors"
        >
          <svg
            className="w-4 h-4"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
            />
          </svg>
          {item.notes ? "Edit notes" : "Add notes"}
        </button>
      </div>

      {/* Notes Modal */}
      {isNotesModalOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-[9999] 
                     flex items-center justify-center p-4"
          onClick={(e) => {
            e.stopPropagation();
            setIsNotesModalOpen(false);
          }}
        >
          <div
            className="bg-white rounded-2xl p-6 max-w-lg w-full shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-xl font-bold mb-4">
              {item.notes ? "Edit" : "Add"} Notes
            </h3>

            <p className="text-sm text-gray-500 mb-3">
              Share your feelings and memories about {item.name}
            </p>

            <textarea
              value={notesText}
              onChange={(e) => setNotesText(e.target.value)}
              placeholder="Write your thoughts, feelings, or memories here..."
              className="w-full h-32 p-3 border border-gray-200 
                         rounded-lg focus:outline-none focus:ring-2 
                         focus:ring-black resize-none"
              autoFocus
            />

            <div className="flex gap-3 mt-4">
              <button
                onClick={() => {
                  onUpdateNotes(item.id, notesText);
                  setIsNotesModalOpen(false);
                }}
                className="flex-1 bg-black text-white px-4 
                           py-2 rounded-full font-bold 
                           hover:bg-gray-800 transition-colors"
              >
                Save
              </button>

              <button
                onClick={() => {
                  setNotesText(item.notes || "");
                  setIsNotesModalOpen(false);
                }}
                className="flex-1 bg-gray-100 text-gray-700 px-4 
                           py-2 rounded-full font-bold 
                           hover:bg-gray-200 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LocationCard;
