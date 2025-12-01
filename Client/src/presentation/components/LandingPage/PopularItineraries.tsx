//import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Heart, Bookmark } from "lucide-react";

export function PopularItineraries() {
  return (
    <section className="py-32 bg-white">
      <div className="container mx-auto px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center max-w-7xl mx-auto">
          {/* Left side - Itinerary preview */}
          <div className="relative">
            {/* Main itinerary card */}
            <div className="bg-white rounded-3xl shadow-2xl overflow-hidden max-w-md border border-gray-100">
              <div className="relative h-72">
                <img
                  src="https://images.unsplash.com/photo-1502921451607-29fa99d270d4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800"
                  alt="Explore Elk, California"
                  className="w-full h-full object-cover"
                />
                <div className="absolute top-6 left-6 bg-white/95 backdrop-blur-sm rounded-full px-5 py-2.5 flex items-center gap-3">
                  <Heart className="w-5 h-5 text-red-500" fill="red" />
                  <Bookmark className="w-5 h-5 text-blue-600" />
                </div>
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <h4 className="mb-2 text-2xl">Explore Elk, California</h4>
                  <p className="text-sm text-white/90">7d • Outdoors</p>
                </div>
              </div>

              {/* Thumbnail gallery */}
              <div className="p-6 flex gap-3">
                <div className="w-24 h-24 rounded-xl overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=200&h=200&fit=crop"
                    alt="Gallery 1"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="w-24 h-24 rounded-xl overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=200&h=200&fit=crop"
                    alt="Gallery 2"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Action buttons */}
              <div className="p-6 space-y-3">
                <button className="w-full py-3.5 border-2 border-blue-600 text-blue-600 rounded-full transition-colors flex items-center justify-center gap-2">
                  <span>+</span>
                  Customize a trip
                </button>
                <button className="w-full py-3.5 border-2 border-gray-900 text-gray-900 rounded-full transition-colors flex items-center justify-center gap-2">
                  <Bookmark className="w-4 h-4" />
                  Save
                </button>
              </div>
            </div>

            {/* Small preview cards */}
            <div className="absolute -left-12 top-40 w-36 h-44 bg-white rounded-2xl shadow-xl overflow-hidden transform -rotate-6 border border-gray-100">
              <img
                src="https://images.unsplash.com/photo-1694786001018-b43efc0a7983?w=200&h=300&fit=crop"
                alt="Beach"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Right side - Text */}
          <div>
            <h2 className="text-gray-900 mb-8 text-5xl leading-tight">
              Popular itineraries.
            </h2>
            <p className="text-gray-600 leading-relaxed text-lg">
              Visit our{" "}
              <a
                href="#"
                className="text-blue-600 underline hover:text-blue-700"
              >
                Inspiration page
              </a>{" "}
              to get ideas and inspiration from other Mindtrippers. Add their
              suggestions to a new trip plan and customize it to make it your
              own.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
