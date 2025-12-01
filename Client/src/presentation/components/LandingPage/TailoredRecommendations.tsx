//import { ImageWithFallback } from "./figma/ImageWithFallback";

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
  return (
    <section className="py-32 bg-gray-50">
      <div className="container mx-auto px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start max-w-7xl mx-auto">
          {/* Left - Tailored recommendations */}
          <div>
            <h2 className="text-gray-900 mb-6 text-4xl">
              Smart
              <br />
              Place Recognition
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-12">
              Upload a photo and we’ll instantly recognize the place or type of
              destination. Get a short, friendly description along with reasons
              why it’s worth visiting
            </p>

            {/* Recommendation cards mockup */}
            <div className="relative">
              <div className="space-y-4">
                {recommendations.map((rec, index) => (
                  <div
                    key={index}
                    className="bg-white rounded-2xl shadow-md overflow-hidden flex items-center gap-4 p-4"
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
                    <div className="w-24 h-24 rounded-xl overflow-hidden flex-shrink-0">
                      <img
                        src={rec.image}
                        alt={rec.label}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-xl">{rec.icon}</span>
                        <h4 className="text-gray-900">{rec.label}</h4>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* User avatar */}
              <div className="absolute -left-8 top-32 w-20 h-20 rounded-full overflow-hidden shadow-lg border-4 border-white z-20">
                <img
                  src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop"
                  alt="Joan Jones"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Right - Customizable trip plans */}
          <div>
            <h2 className="text-gray-900 mb-6 text-4xl">
              Travel Diary
              <br />
              From Your Photos
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-12">
              Upload your photo - we’ll generate a personalized travel diary
              entry based on the scene, mood, and location. Perfect for trip
              memories or social posts.
            </p>

            {/* Trip plan mockup */}
            <div className="bg-white rounded-3xl shadow-xl p-6 max-w-md">
              <div className="flex items-center justify-between mb-6">
                <h4 className="text-gray-900 text-xl">Trip to Portugal</h4>
                <div className="flex items-center -space-x-2">
                  <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-white">
                    <img
                      src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop"
                      alt="User 1"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-white">
                    <img
                      src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop"
                      alt="User 2"
                      className="w-full h-full object-cover"
                    />
                  </div>
                </div>
              </div>

              <div className="border-b border-gray-200 mb-6">
                <button className="px-4 py-2 border-b-2 border-blue-600 text-blue-600">
                  Diary
                </button>
              </div>

              <div className="space-y-4">
                <div className="text-sm text-gray-500 mb-3">Day 1</div>

                {itineraryItems.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-4 pb-4 border-b border-gray-100 last:border-0"
                  >
                    <div className="flex-shrink-0">
                      {item.images ? (
                        <div className="flex -space-x-2">
                          {item.images.map((img, i) => (
                            <div
                              key={i}
                              className="w-12 h-12 rounded-lg overflow-hidden border-2 border-white"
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
                        <div className="w-12 h-12 rounded-lg overflow-hidden">
                          <img
                            src={item.image || ""}
                            alt=""
                            className="w-full h-full object-cover"
                          />
                        </div>
                      )}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-sm">🏨</span>
                        <h5 className="text-gray-900">{item.title}</h5>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-gray-500">
                        <span className="text-xs">🕐</span>
                        <span>{item.subtitle}</span>
                      </div>
                    </div>
                    <button className="text-gray-400 hover:text-gray-600">
                      <span className="text-xl">⋯</span>
                    </button>
                  </div>
                ))}

                <button className="w-full py-3 text-blue-600 text-center flex items-center justify-center gap-2 text-sm">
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
