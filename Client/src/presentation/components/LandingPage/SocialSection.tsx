//import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Instagram, Send } from "lucide-react";

const socialImages = [
  "https://images.unsplash.com/photo-1726669451920-f84bfadec5b9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=500",
  "https://images.unsplash.com/photo-1592770513093-b518de3530b7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=500",
  "https://images.unsplash.com/photo-1680715363920-a9f9a767f794?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=500",
  "https://images.unsplash.com/photo-1678393834156-f8aed69b05f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=500",
];

const hashtags = [
  "#traveldifferently",
  "#VoyAIage",
  "#traveltogether",
  "#travelyourway",
];

export function SocialSection() {
  return (
    <section className="py-16 md:py-32 bg-slate-50 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:16px_16px] opacity-50"></div>
      
      <div className="container mx-auto px-6 md:px-8 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          <div className="mb-12 md:mb-16">
            <span className="text-gray-900 font-semibold tracking-wider text-sm uppercase mb-4 block">Community</span>
            <h2 className="text-slate-900 text-3xl md:text-5xl font-bold tracking-tight">
              Tag us on your next trip.
            </h2>
          </div>

          {/* Image Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
            {socialImages.map((image, index) => (
              <div
                key={index}
                className="group relative aspect-square rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl hover:shadow-gray-500/20 transition-all duration-500 cursor-pointer"
              >
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors z-10 duration-300"></div>
                <img
                  src={image}
                  alt={`Travel photo ${index + 1}`}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 z-20">
                  <div className="bg-white/90 backdrop-blur p-2 rounded-full shadow-sm">
                    <Instagram className="w-4 h-4 text-gray-900" />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Social Icons */}
          <div className="flex items-center justify-center gap-8 mb-12">
            <a
              href="#"
              className="group relative w-16 h-16 rounded-full bg-white flex items-center justify-center shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-gray-900 to-slate-800 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <Instagram className="w-7 h-7 text-slate-700 group-hover:text-white relative z-10 transition-colors" />
            </a>
            <a
              href="#"
              className="group relative w-16 h-16 rounded-full bg-white flex items-center justify-center shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="absolute inset-0 bg-gradient-to-tr from-gray-900 to-slate-800 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              <Send className="w-7 h-7 text-slate-700 group-hover:text-white relative z-10 transition-colors ml-1" />
            </a>
          </div>

          {/* Hashtags */}
          <div className="flex flex-wrap items-center justify-center gap-3">
            {hashtags.map((tag) => (
              <span 
                key={tag} 
                className="px-4 py-2 rounded-full bg-white border border-slate-200 text-slate-600 text-sm font-medium hover:border-gray-300 hover:text-black hover:bg-gray-50 transition-colors cursor-default"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
