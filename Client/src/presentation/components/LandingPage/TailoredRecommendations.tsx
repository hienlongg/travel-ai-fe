//import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useNavigate } from "react-router-dom";
import { Sparkles, MapPin, Calendar, Camera } from "lucide-react";

const recommendations = [
  {
    image:
      "https://images.unsplash.com/photo-1678393834156-f8aed69b05f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400",
    label: "Tropical Beach",
    icon: "🏝️",
  },
  {
    image:
      "https://images.unsplash.com/photo-1757358938541-c56a0c7c5846?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400",
    label: "Seafood",
    icon: "🍽️",
  },
  {
    image:
      "https://images.unsplash.com/photo-1549986432-5060067864b5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=400",
    label: "The Solo Wanderer",
    icon: "🌵",
  },
];

const itineraryItems = [
  {
    title: "Costa Luz",
    subtitle: "3pm check-in • 2 nights",
    images: [
      "https://images.unsplash.com/photo-1678393834156-f8aed69b05f2?w=100&h=100&fit=crop",
      "https://images.unsplash.com/photo-1592770513093-b518de3530b7?w=100&h=100&fit=crop",
    ],
  },
  {
    title: "Belém Tower",
    subtitle: "10:00am",
    image:
      "https://images.unsplash.com/photo-1764377848890-01ec8b1991f1?w=100&h=100&fit=crop",
  },
];

export function TailoredRecommendations() {
  const navigate = useNavigate();

  return (
    <section className="py-16 md:py-32 bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>

      <div className="container mx-auto px-6 md:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-32 items-start max-w-7xl mx-auto">
          {/* Left - Tailored recommendations */}
          <div className="relative">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gray-50 border border-gray-200 text-gray-900 text-xs font-medium mb-6">
              <Sparkles className="w-3 h-3" />
              AI Recognition
            </div>
            <h2 className="text-slate-900 mb-6 text-3xl md:text-4xl font-bold tracking-tight">
              Smart
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-900 to-slate-700">
                Place Recognition
              </span>
            </h2>
            <p className="text-slate-600 text-base md:text-lg leading-relaxed mb-12 font-light">
              Upload a photo and we’ll instantly recognize the place or type of
              destination. Get a short, friendly description along with reasons
              why it’s worth visiting
            </p>

            {/* Recommendation cards mockup */}
            <div className="relative h-[400px]">
              <div className="space-y-4">
                {recommendations.map((rec, index) => (
                  <div
                    key={index}
                    className="bg-white/80 backdrop-blur-md rounded-2xl shadow-lg border border-white/50 overflow-hidden flex items-center gap-4 p-4 transition-all duration-500 hover:shadow-xl hover:scale-105 hover:bg-white"
                    style={{
                      transform: `translateX(${index * 20}px) rotate(${
                        index * -2
                      }deg)`,
                      position: index > 0 ? "absolute" : "relative",
                      top: index > 0 ? `${index * 80}px` : "auto",
                      zIndex: recommendations.length - index,
                      width: "85%",
                    }}
                  >
                    <div className="w-24 h-24 rounded-xl overflow-hidden flex-shrink-0 shadow-sm">
                      <img
                        src={rec.image}
                        alt={rec.label}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-2xl">{rec.icon}</span>
                        <h4 className="text-slate-900 font-bold text-lg">
                          {rec.label}
                        </h4>
                      </div>
                      <div className="h-2 w-24 bg-slate-100 rounded-full mt-2"></div>
                      <div className="h-2 w-16 bg-slate-100 rounded-full mt-1.5"></div>
                    </div>
                  </div>
                ))}
              </div>

              {/* User avatar */}
              <div className="absolute -left-8 top-32 w-20 h-20 rounded-full overflow-hidden shadow-xl border-4 border-white z-20 ring-4 ring-gray-50">
                <img
                  src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop"
                  alt="Joan Jones"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Right - Customizable trip plans */}
          <div className="relative">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-50 border border-slate-200 text-slate-900 text-xs font-medium mb-6">
              <Camera className="w-3 h-3" />
              Memories
            </div>
            <h2 className="text-slate-900 mb-6 text-3xl md:text-4xl font-bold tracking-tight">
              Travel Diary
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-slate-800 to-gray-900">
                From Your Journeys
              </span>
            </h2>
            <p className="text-slate-600 text-lg leading-relaxed mb-12 font-light">
              Type a place name or address – we’ll save it as a diary entry with
              time and location. Add optional notes to capture what you did, how
              you felt, or any special moments.
            </p>

            {/* Trip plan mockup */}
            <div className="bg-white rounded-3xl shadow-2xl shadow-gray-500/10 p-8 max-w-md border border-slate-100 relative">
              {/* Decorative gradient blob */}
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-slate-200 rounded-full blur-3xl opacity-30 pointer-events-none"></div>

              <div className="flex items-center justify-between mb-8">
                <div>
                  <h4 className="text-slate-900 text-xl font-bold">
                    Trip to Portugal
                  </h4>
                  <span className="text-xs text-slate-500 font-medium">
                    Oct 24 - Nov 02
                  </span>
                </div>
                <div className="flex items-center -space-x-3">
                  <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-white shadow-sm">
                    <img
                      src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop"
                      alt="User 1"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-white shadow-sm">
                    <img
                      src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop"
                      alt="User 2"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="w-10 h-10 rounded-full bg-slate-100 border-2 border-white flex items-center justify-center text-xs font-bold text-slate-500 shadow-sm">
                    +2
                  </div>
                </div>
              </div>

              <div className="flex border-b border-slate-100 mb-6">
                <button className="px-4 py-2 border-b-2 border-gray-900 text-gray-900 font-medium text-sm">
                  Diary
                </button>
                {/* <button className="px-4 py-2 text-slate-400 font-medium text-sm hover:text-slate-600 transition-colors">
                  Itinerary
                </button>
                <button className="px-4 py-2 text-slate-400 font-medium text-sm hover:text-slate-600 transition-colors">
                  Budget
                </button> */}
              </div>

              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div className="text-sm font-bold text-slate-900">Day 1</div>
                  <div className="text-xs text-slate-400">Lisbon</div>
                </div>

                {itineraryItems.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-4 pb-6 border-b border-slate-50 last:border-0 group"
                  >
                    <div className="flex-shrink-0">
                      {item.images ? (
                        <div className="flex -space-x-3">
                          {item.images.map((img, i) => (
                            <div
                              key={i}
                              className="w-14 h-14 rounded-xl overflow-hidden border-2 border-white shadow-sm transition-transform group-hover:scale-105"
                            >
                              <img
                                src={img}
                                alt=""
                                className="w-full h-full object-cover"
                              />
                            </div>
                          ))}
                        </div>
                      ) : (
                        <div className="w-14 h-14 rounded-xl overflow-hidden shadow-sm transition-transform group-hover:scale-105">
                          <img
                            src={item.image || ""}
                            alt=""
                            className="w-full h-full object-cover"
                          />
                        </div>
                      )}
                    </div>
                    <div className="flex-1 pt-1">
                      <div className="flex items-center gap-2 mb-1">
                        <MapPin className="w-3 h-3 text-gray-500" />
                        <h5 className="text-slate-900 font-semibold text-sm">
                          {item.title}
                        </h5>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-slate-500">
                        <Calendar className="w-3 h-3" />
                        <span>{item.subtitle}</span>
                      </div>
                    </div>
                    <button className="text-slate-300 hover:text-slate-600 transition-colors">
                      <span className="text-xl">⋯</span>
                    </button>
                  </div>
                ))}

                <button
                  onClick={() => navigate("/travellog")}
                  className="w-full py-3.5 border border-dashed border-gray-300 text-gray-900 rounded-xl text-sm font-medium hover:bg-gray-50 hover:border-gray-400 transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <span>+</span>
                  Add memories
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
