//import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Instagram } from "lucide-react";

const socialImages = [
  "https://images.unsplash.com/photo-1726669451920-f84bfadec5b9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=500",
  "https://images.unsplash.com/photo-1592770513093-b518de3530b7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=500",
  "https://images.unsplash.com/photo-1680715363920-a9f9a767f794?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=500",
  "https://images.unsplash.com/photo-1678393834156-f8aed69b05f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=500",
];

const hashtags = [
  "#traveldifferently",
  "#mindtriptrip",
  "#mindtrip",
  "#traveltogether",
  "#travelyourway",
];

export function SocialSection() {
  return (
    <section className="py-32 bg-white">
      <div className="container mx-auto px-8">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-gray-900 mb-16 text-5xl">
            Tag us on your next trip.
          </h2>

          {/* Image Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
            {socialImages.map((image, index) => (
              <div
                key={index}
                className="aspect-square rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow cursor-pointer"
              >
                <img
                  src={image}
                  alt={`Travel photo ${index + 1}`}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
            ))}
          </div>

          {/* Social Icons */}
          <div className="flex items-center justify-center gap-6 mb-8">
            <a
              href="#"
              className="w-14 h-14 rounded-full bg-gray-900 flex items-center justify-center hover:bg-gray-700 transition-colors"
            >
              <Instagram className="w-6 h-6 text-white" />
            </a>
            <a
              href="#"
              className="w-14 h-14 rounded-full bg-gray-900 flex items-center justify-center hover:bg-gray-700 transition-colors"
            >
              <svg
                className="w-6 h-6 text-white"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
              </svg>
            </a>
          </div>

          {/* Hashtags */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            {hashtags.map((tag) => (
              <span key={tag} className="text-gray-900 text-lg">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
