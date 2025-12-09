import { useEffect, useState } from "react";
import Sidebar from "../components/Common/SideBar";
import TravelLog from "../components/TravelLogPage/TravelLog";
import MapView from "../components/TravelLogPage/MapView";
import {
  INITIAL_DATA,
  type LocationItem,
} from "../../data/TravelLogPage/travelData";

import type {
  TravelLogLocation,
  TravelLogGetResponse,
  TravelLogAddVisitedResponse,
} from "../../types/location";

// Backend base URL (you can override via Vite env)
const API_BASE =
  import.meta.env.VITE_API_BASE_URL ?? "http://localhost:5000";

/**
 * Map a backend TravelLogLocation to the UI LocationItem type.
 * This keeps the TravelLog components independent from backend structure.
 */
function mapBackendLocationToLocationItem(
  loc: TravelLogLocation
): LocationItem {
  const generatedId = Date.now() + Math.random();

  return {
    id: generatedId,
    name: loc.name,
    address: loc.address,
    category: "Attractions", // Default category for backend locations
    imageUrls: loc.imageUrl ? [loc.imageUrl] : [],
    isFavorite: false,
    lat: loc.lat,
    lng: loc.lng,
  };
}

export default function TravelLogPage() {
  const [isSidebarModalOpen, setIsSidebarModalOpen] = useState(false);

  const [locations, setLocations] = useState<LocationItem[]>([]);
  const [visitedCount, setVisitedCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // ---------------------------------------------------------------------------
  // Load travel log from backend on first render
  // ---------------------------------------------------------------------------
  useEffect(() => {
    let isMounted = true;

    async function fetchTravelLog() {
      setLoading(true);
      try {
        const res = await fetch(`${API_BASE}/api/travel-log`, {
          method: "GET",
          credentials: "include",
        });

        // Nếu không OK thì đọc text để debug, ĐỪNG .json() liền
        if (!res.ok) {
          const text = await res.text();
          console.error("Travel log failed:", res.status, text);
          throw new Error(
            res.status === 401
              ? "Bạn chưa đăng nhập, vui lòng login trước."
              : `Request failed with status ${res.status}`
          );
        }

        const data: TravelLogGetResponse = await res.json();

        if (!data.success) {
          throw new Error("Failed to load travel log");
        }

        if (!isMounted) return;

        const mapped = (data.locations || []).map(
          mapBackendLocationToLocationItem
        );
        setLocations(mapped);
        setVisitedCount(data.visitedCount ?? mapped.length);
        setError(null);
      } catch (err: any) {
        console.error(err);
        if (!isMounted) return;

        setError(
          err?.message ??
          "Failed to load travel log from server, using demo data."
        );
        setLocations(INITIAL_DATA);
        setVisitedCount(INITIAL_DATA.length);
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    fetchTravelLog();

    return () => {
      isMounted = false;
    };
  }, []);

  // ---------------------------------------------------------------------------
  // CRUD actions on local state (favorite, delete, add images)
  // ---------------------------------------------------------------------------

  const handleDelete = (id: number) => {
    if (window.confirm("Delete this place?")) {
      setLocations((prev) => prev.filter((item) => item.id !== id));
    }
  };

  const handleToggleFavorite = (id: number) => {
    setLocations((prev) =>
      prev.map((l) =>
        l.id === id ? { ...l, isFavorite: !l.isFavorite } : l
      )
    );
  };

  const handleAddImages = (id: number, files: File[]) => {
    const newUrls = files.map((file) => URL.createObjectURL(file));
    setLocations((prev) =>
      prev.map((loc) =>
        loc.id === id
          ? { ...loc, imageUrls: [...loc.imageUrls, ...newUrls] }
          : loc
      )
    );
  };

  /**
   * Add a new visited location by name.
   * This calls the backend Phase 3 endpoint which resolves the place,
   * enriches it (CSV + OSM + Google CSE) and stores it in MongoDB.
   */
  const handleAddVisitedByName = async (name: string) => {
    const trimmed = name.trim();
    if (!trimmed) return;

    try {
      const res = await fetch(`${API_BASE}/api/travel-log/visited`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ name: trimmed }),
      });

      const data: TravelLogAddVisitedResponse = await res.json();

      if (!data.success || !data.location) {
        throw new Error(
          data.error || "The location is invalid or could not be found."
        );
      }

      const newItem = mapBackendLocationToLocationItem(data.location);

      setLocations((prev) => [newItem, ...prev]);

      setVisitedCount((prev) =>
        typeof data.visitedCount === "number" ? data.visitedCount : prev + 1
      );
    } catch (err: any) {
      console.error(err);
      alert(err?.message || "Failed to add visited location");
    }
  };

  return (
    <div className="flex h-screen w-full bg-white relative overflow-hidden">
      {/* 1. SIDEBAR */}
      <div className="shrink-0 h-full relative z-[2000]">
        <Sidebar onModalChange={setIsSidebarModalOpen} />
      </div>

      {/* 2. LIST (Center) */}
      <div className="flex-1 bg-gray-50 p-6 overflow-y-auto flex justify-center items-start">
        <TravelLog
          isParentModalOpen={isSidebarModalOpen}
          locations={locations}
          onDelete={handleDelete}
          onToggleFavorite={handleToggleFavorite}
          onAddImages={handleAddImages}
          onAddVisitedByName={handleAddVisitedByName}
          loading={loading}
          visitedCount={visitedCount}
        />
      </div>

      {/* 3. MAP (Right) */}
      <div className="flex-1 h-full relative z-0 min-w-0 bg-gray-100 rounded-4xl overflow-hidden">
        <MapView locations={locations} />
      </div>

      {/* Optional simple error badge */}
      {error && (
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-red-500 text-white text-xs px-3 py-1 rounded-full shadow">
          {error}
        </div>
      )}
    </div>
  );
}
