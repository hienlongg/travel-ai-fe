import { useEffect, useState } from "react";
import Sidebar from "../components/Common/SideBar";
import TravelLog from "../components/TravelLogPage/TravelLog";
import MapView from "../components/TravelLogPage/MapView";
import type {
  LocationItem,
  TravelLogLocation,
  TravelLogGetResponse,
  TravelLogAddVisitedResponse,
} from "../../types/location";

// Backend base URL (you can override via Vite env)
const API_BASE = import.meta.env.VITE_API_BASE_URL ?? "http://localhost:5000";

/*
- Map a backend TravelLogLocation to the UI LocationItem type.
- This keeps the TravelLog components independent from backend structure.
*/
function mapBackendLocationToLocationItem(
  loc: TravelLogLocation
): LocationItem {
  const generatedId = Date.now() + Math.random();

  return {
    id: generatedId,
    name: loc.name,
    address: loc.address,
    // category: "Attractions", // Default category for backend locations
    imageUrls: loc.imageUrl ? [loc.imageUrl] : [],
    isFavorite: false,
    lat: loc.lat,
    lng: loc.lng,
    slug: loc.slug,
    notes: loc.notes,
  };
}

export default function TravelLogPage() {
  const [isSidebarModalOpen, setIsSidebarModalOpen] = useState(false);

  const [locations, setLocations] = useState<LocationItem[]>([]);
  const [visitedCount, setVisitedCount] = useState(0);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Load travel log from backend on first render
  useEffect(() => {
    let isMounted = true;

    async function fetchTravelLog() {
      setLoading(true);
      try {
        const res = await fetch(`${API_BASE}/api/travel-log`, {
          method: "GET",
          credentials: "include",
        });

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
        setLocations([]);
        setVisitedCount(0);
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    fetchTravelLog();

    return () => {
      isMounted = false;
    };
  }, []);

  // CRUD actions on local state (favorite, delete, add images)
  const handleDelete = async (id: number) => {
    const item = locations.find((l) => l.id === id);
    if (!item) return;

    if (window.confirm(`Delete "${item.name}"?`)) {
      // 1. Optimistic update (remove from UI immediately)
      setLocations((prev) => prev.filter((i) => i.id !== id));
      setVisitedCount((prev) => Math.max(0, prev - 1));

      // 2. Call Backend API if slug exists (backend may not support DELETE yet)
      if (item.slug) {
        try {
          const res = await fetch(
            `${API_BASE}/api/travel-log/visited/${item.slug}`,
            {
              method: "DELETE",
              credentials: "include",
            }
          );

          if (!res.ok) {
            // Backend might not support DELETE yet - just log warning
            console.warn(
              `Delete API returned ${res.status}. Item removed from UI only.`
            );
          } else {
            console.log(`Successfully deleted ${item.name} from server`);
          }
        } catch (err) {
          // Network error or backend not available - item still removed from UI
          console.warn(
            "Delete API call failed (backend may not support it yet):",
            err
          );
        }
      } else {
        // No slug means it's a local-only item (e.g., from INITIAL_DATA)
        console.log("Item has no slug, removed from UI only");
      }
    }
  };

  const handleToggleFavorite = (id: number) => {
    setLocations((prev) =>
      prev.map((l) => (l.id === id ? { ...l, isFavorite: !l.isFavorite } : l))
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

  const handleUpdateNotes = async (id: number, notes: string) => {
    const item = locations.find((l) => l.id === id);
    if (!item) return;

    // 1. Optimistic update (update UI immediately)
    setLocations((prev) =>
      prev.map((loc) => (loc.id === id ? { ...loc, notes } : loc))
    );

    // 2. Call backend API if slug exists
    if (item.slug) {
      try {
        const res = await fetch(
          `${API_BASE}/api/travel-log/visited/${item.slug}`,
          {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            credentials: "include",
            body: JSON.stringify({ note: notes }),
          }
        );

        if (!res.ok) {
          console.warn(`Failed to update notes on server: ${res.status}`);
        } else {
          console.log(`Successfully updated notes for ${item.name}`);
        }
      } catch (err) {
        console.warn("Failed to update notes on server:", err);
      }
    } else {
      console.log("Item has no slug, notes saved locally only");
    }
  };

  // Helper to autocorrect location name using OpenStreetMap Nominatim
  const resolveLocationName = async (query: string): Promise<string> => {
    try {
      const url = `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(
        query
      )}&format=json&limit=1&addressdetails=1`;
      const res = await fetch(url, {
        headers: {
          "Accept-Language": "vi-VN,vi;q=0.9,en;q=0.8",
        },
      });
      const data = await res.json();

      if (data && data.length > 0 && data[0].display_name) {
        // Get the first part of the display name (usually the place name)
        const firstName = data[0].display_name.split(",")[0].trim();
        return firstName || query;
      }
    } catch (e) {
      console.warn("Name resolution failed, using original input:", e);
    }
    return query;
  };

  /*
- Add a new visited location by name.
- This calls the backend Phase 3 endpoint which resolves the place,
- Enriches it (CSV + OSM + Google CSE) and stores it in MongoDB.
*/
  const handleAddVisitedByName = async (name: string) => {
    const trimmed = name.trim();
    if (!trimmed) return;

    // Autocorrect name
    const resolvedName = await resolveLocationName(trimmed);

    try {
      const res = await fetch(`${API_BASE}/api/travel-log/visited`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        credentials: "include",
        body: JSON.stringify({ name: resolvedName }),
      });

      const data: TravelLogAddVisitedResponse = await res.json();

      if (!data.success || !data.location) {
        const errorMsg =
          data.error || "The location could not be found or is invalid.";
        throw new Error(errorMsg);
      }

      const newItem = mapBackendLocationToLocationItem(data.location);

      setLocations((prev) => [newItem, ...prev]);

      setVisitedCount((prev) =>
        typeof data.visitedCount === "number" ? data.visitedCount : prev + 1
      );
    } catch (err: any) {
      console.error("Failed to add visited location:", err);

      // Show user-friendly error message
      const userMessage =
        err?.message?.includes("invalid") ||
        err?.message?.includes("not be found")
          ? `Could not find "${resolvedName}". Please try:\n• A more specific name (e.g., "Bitexco Tower" instead of "tower")\n• A well-known landmark or city name\n• Checking the spelling`
          : `Failed to add location: ${err?.message || "Unknown error"}`;

      alert(userMessage);
    }
  };

  const [viewMode, setViewMode] = useState<'list' | 'map'>('list');

  // ... existing code ...

  return (
    <div className="flex h-screen w-full bg-white relative overflow-hidden">
      {/* 1. SIDEBAR */}
      <div className="shrink-0 h-full relative z-[2000]">
        <Sidebar onModalChange={setIsSidebarModalOpen} />
      </div>

      {/* MOBILE TABS (List / Map Switcher) - Visible only on mobile */}
      {/* Placed absolute or fixed? It should be in the flow of the main content ideally, 
          but since we have two parallel divs, we might need a wrapper or put it in one of them 
          or just fixed at bottom/top. 
          Let's put it fixed at the bottom for easy reach? Or top? 
          The Sidebar hamburger is top-left.
          Let's put Tabs at the top right or floating bottom. 
          Floating Bottom is good for maps. */}
      
      <div className="md:hidden fixed bottom-6 left-1/2 -translate-x-1/2 z-[1500] 
                      bg-white rounded-full shadow-lg border border-gray-200 p-1 flex gap-1">
          <button
            onClick={() => setViewMode('list')}
            className={`px-6 py-2 rounded-full text-sm font-semibold transition-colors
              ${viewMode === 'list' ? 'bg-black text-white' : 'text-gray-600 hover:bg-gray-100'}`}
          >
            List
          </button>
          <button
            onClick={() => setViewMode('map')}
            className={`px-6 py-2 rounded-full text-sm font-semibold transition-colors
              ${viewMode === 'map' ? 'bg-black text-white' : 'text-gray-600 hover:bg-gray-100'}`}
          >
            Map
          </button>
      </div>

      {/* 2. LIST (Center) */}
      <div className={`
          flex-1 bg-gray-50 p-6 overflow-y-auto items-start
          ${viewMode === 'map' ? 'hidden md:flex' : 'flex'}
      `}>
        {error && (
          <div className="mb-4 p-4 bg-red-100 border border-red-400 text-red-700 rounded w-full">
            {error}
          </div>
        )}
        <TravelLog
          isParentModalOpen={isSidebarModalOpen}
          locations={locations}
          onDelete={handleDelete}
          onToggleFavorite={handleToggleFavorite}
          onAddImages={handleAddImages}
          onUpdateNotes={handleUpdateNotes}
          onAddVisitedByName={handleAddVisitedByName}
          loading={loading}
          visitedCount={visitedCount}
        />
      </div>

      {/* 3. MAP (Right) */}
      <div
        className={`
          flex-1 h-full relative z-0 
          min-w-0 bg-gray-100 md:rounded-l-4xl 
          overflow-hidden
          ${viewMode === 'list' ? 'hidden md:block' : 'block'}
        `}
      >
        <MapView locations={locations} />
      </div>
    </div>
  );
}
