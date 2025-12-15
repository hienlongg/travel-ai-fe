//import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useNavigate } from "react-router-dom";
import { Heart, Bookmark, ArrowRight } from "lucide-react";

export function PopularItineraries() {
  const navigate = useNavigate();

  return (
    <section className="py-16 md:py-32 bg-slate-50 relative">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 md:gap-24 items-center max-w-7xl mx-auto">
          {/* Left side - Itinerary preview */}
          <div className="relative group perspective-1000">
            {/* Background blur effect */}
            <div className="absolute -inset-4 bg-gradient-to-r from-gray-500 to-slate-500 rounded-[2.5rem] blur-2xl opacity-20 group-hover:opacity-30 transition-opacity duration-500"></div>

            {/* Main itinerary card */}
            <div className="relative bg-white rounded-3xl shadow-2xl overflow-hidden max-w-md mx-auto lg:mx-0 border border-white/50 z-10 transition-transform duration-500 group-hover:rotate-y-2">
              <div className="relative h-64 md:h-80 overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1502921451607-29fa99d270d4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800"
                  alt="Explore Elk, California"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                <div className="absolute top-6 left-6 bg-white/90 backdrop-blur-md rounded-full px-5 py-2.5 flex items-center gap-3 shadow-lg">
                  <Heart className="w-5 h-5 text-red-500 fill-red-500" />
                  <Bookmark className="w-5 h-5 text-gray-900" />
                </div>
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <h4 className="mb-2 text-2xl md:text-3xl font-bold tracking-tight">
                    Explore Phú Quốc, An Giang
                  </h4>
                  <div className="flex items-center gap-2 text-white/90 font-medium">
                    <span className="bg-white/20 backdrop-blur px-3 py-1 rounded-full text-sm">
                      7 days
                    </span>
                    <span className="bg-white/20 backdrop-blur px-3 py-1 rounded-full text-sm">
                      Outdoors
                    </span>
                  </div>
                </div>
              </div>

              {/* Thumbnail gallery */}
              <div className="p-6 flex gap-4 bg-white">
                <div className="w-24 h-24 rounded-2xl overflow-hidden shadow-md cursor-pointer hover:opacity-90 transition-opacity">
                  <img
                    src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=200&h=200&fit=crop"
                    alt="Gallery 1"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="w-24 h-24 rounded-2xl overflow-hidden shadow-md cursor-pointer hover:opacity-90 transition-opacity">
                  <img
                    src="https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=200&h=200&fit=crop"
                    alt="Gallery 2"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="w-24 h-24 rounded-2xl overflow-hidden shadow-md bg-slate-100 flex items-center justify-center text-slate-400 cursor-pointer hover:bg-slate-200 transition-colors">
                  <span className="text-lg font-medium">+4</span>
                </div>
              </div>

              {/* Action buttons */}
              <div className="p-6 pt-0 space-y-3">
                <button
                  onClick={() => navigate("/chat")}
                  className="w-full py-4 bg-gray-50 text-gray-900 rounded-2xl font-semibold hover:bg-gray-100 transition-colors flex items-center justify-center gap-2 group/btn cursor-pointer"
                >
                  <span className="text-xl group-hover/btn:rotate-90 transition-transform duration-300">
                    +
                  </span>
                  Get your tailored trip
                </button>
                <button className="w-full py-4 border border-slate-200 text-slate-700 rounded-2xl font-semibold hover:border-slate-300 hover:bg-slate-50 transition-colors flex items-center justify-center gap-2">
                  <Bookmark className="w-5 h-5" />
                  Save to wishlist
                </button>
              </div>
            </div>

            {/* Small preview cards */}
            <div className="hidden lg:block absolute -left-12 top-40 w-40 h-52 bg-white rounded-2xl shadow-xl overflow-hidden transform -rotate-6 border-4 border-white z-0 transition-transform duration-500 group-hover:-rotate-12 group-hover:-translate-x-4">
              <img
                src="https://images.unsplash.com/photo-1694786001018-b43efc0a7983?w=200&h=300&fit=crop"
                alt="Beach"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Right side - Text */}
          <div className="text-center lg:text-left">
            <span className="text-gray-900 font-semibold tracking-wider text-sm uppercase mb-4 block">
              Inspiration
            </span>
            <h2 className="text-slate-900 mb-6 md:mb-8 text-3xl md:text-5xl font-bold tracking-tight leading-tight">
              Personalised itineraries.
            </h2>
            <p className="text-slate-600 leading-relaxed text-base md:text-lg mb-8 font-light">
              {/* Visit our{" "}
              <a
                href="#"
                className="text-gray-900 font-medium underline decoration-gray-300 underline-offset-4 hover:text-black hover:decoration-gray-500 transition-all"
              >
                Inspiration page
              </a>{" "} */}
              Discover suitable destinations, add them to your trip plan to
              create a journey that’s uniquely yours.
            </p>

            <button
              onClick={() => navigate("/chat")}
              className="group flex items-center gap-3 px-8 py-4 bg-slate-900 text-white rounded-full font-medium hover:bg-slate-800 transition-all hover:shadow-lg hover:-translate-y-1 cursor-pointer"
            >
              Explore your itineraries
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
