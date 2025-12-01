//import { ImageWithFallback } from "./figma/ImageWithFallback";
import {
  Palmtree,
  Theater,
  UtensilsCrossed,
  Building2,
  Bike,
  Waves,
} from "lucide-react";

const interests = [
  {
    icon: Palmtree,
    label: "Spa / Wellness",
    image:
      "https://images.unsplash.com/photo-1615534049068-b5c0a0c14cc6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGElMjB3ZWxsbmVzcyUyMHRyYXZlbHxlbnwxfHx8fDE3NjQ2MDQ3NDR8MA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    icon: Theater,
    label: "Theater",
    image:
      "https://images.unsplash.com/photo-1764377848890-01ec8b1991f1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoaXN0b3JpY2FsJTIwYnVpbGRpbmclMjB0b3VyfGVufDF8fHx8MTc2NDYwNDc0NXww&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    icon: UtensilsCrossed,
    label: "Beach",
    image:
      "https://images.unsplash.com/photo-1694786001018-b43efc0a7983?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWFjaCUyMHZhY2F0aW9uJTIwdHJvcGljYWx8ZW58MXx8fHwxNzY0NTI1NjY5fDA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    icon: Building2,
    label: "Resorts",
    image:
      "https://images.unsplash.com/photo-1615534049068-b5c0a0c14cc6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGElMjB3ZWxsbmVzcyUyMHRyYXZlbHxlbnwxfHx8fDE3NjQ2MDQ3NDR8MA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    icon: UtensilsCrossed,
    label: "Fine Dining",
    image:
      "https://images.unsplash.com/photo-1694786001018-b43efc0a7983?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWFjaCUyMHZhY2F0aW9uJTIwdHJvcGljYWx8ZW58MXx8fHwxNzY0NTI1NjY5fDA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    icon: Palmtree,
    label: "Wildlife",
    image:
      "https://images.unsplash.com/photo-1615534049068-b5c0a0c14cc6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGElMjB3ZWxsbmVzcyUyMHRyYXZlbHxlbnwxfHx8fDE3NjQ2MDQ3NDR8MA&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    icon: Building2,
    label: "Historical Tours",
    image:
      "https://images.unsplash.com/photo-1764377848890-01ec8b1991f1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoaXN0b3JpY2FsJTIwYnVpbGRpbmclMjB0b3VyfGVufDF8fHx8MTc2NDYwNDc0NXww&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    icon: Bike,
    label: "Cycling",
    image:
      "https://images.unsplash.com/photo-1752009227157-8523fc97dfa5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjeWNsaW5nJTIwYWR2ZW50dXJlfGVufDF8fHx8MTc2NDU5NDYwNnww&ixlib=rb-4.1.0&q=80&w=1080",
  },
  {
    icon: Waves,
    label: "Water Sports",
    image:
      "https://images.unsplash.com/photo-1544642058-1f01423e7a16?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3YXRlciUyMHNwb3J0cyUyMGRpdmluZ3xlbnwxfHx8fDE3NjQ1ODkxNTd8MA&ixlib=rb-4.1.0&q=80&w=1080",
  },
];

export function HowItWorks() {
  return (
    <section className="py-32 bg-gray-50">
      <div className="container mx-auto px-12">
        <div className="text-center mb-20">
          <h2 className="text-gray-900 mb-4 text-5xl">How it Works</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center max-w-7xl mx-auto">
          {/* Left side - Text */}
          <div>
            <h3 className="text-gray-900 mb-8 text-4xl leading-tight">
              Start chatting
              <br />
              with us.
            </h3>
            <p className="text-gray-600 leading-relaxed text-lg mb-6">
              Ask us for suggestions for any destination or ask us for an entire
              itinerary. Be as specific as you can about the types of
              experiences that interest you or take our quiz to determine your
              travel style.
            </p>
          </div>

          {/* Right side - Interest bubbles with image */}
          <div className="relative">
            {/* Center image placeholder */}
            <div className="w-40 h-40 rounded-full bg-gradient-to-br from-blue-100 to-purple-100 mx-auto mb-8 flex items-center justify-center overflow-hidden border-4 border-white shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop"
                alt="Chat assistant"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Interest bubbles arranged in circular pattern */}
            <div className="relative h-96">
              {interests.map((interest, index) => {
                const Icon = interest.icon;
                const angle =
                  (index / interests.length) * 2 * Math.PI - Math.PI / 2;
                const radius = 180;
                const x = Math.cos(angle) * radius;
                const y = Math.sin(angle) * radius;

                return (
                  <div
                    key={index}
                    className="absolute w-28 h-28 rounded-2xl overflow-hidden shadow-xl hover:scale-110 transition-transform cursor-pointer border-2 border-white"
                    style={{
                      left: `calc(50% + ${x}px - 3.5rem)`,
                      top: `calc(50% + ${y}px - 3.5rem)`,
                    }}
                  >
                    <img
                      src={interest.image}
                      alt={interest.label}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end p-3">
                      <div className="flex items-center gap-1.5 text-white text-xs">
                        <Icon className="w-3.5 h-3.5" />
                        <span className="line-clamp-1">{interest.label}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Chat input mockup */}
            <div className="mt-12 max-w-lg mx-auto">
              <div className="bg-white border-2 border-gray-900 rounded-full px-8 py-5 flex items-center gap-4 shadow-lg">
                <input
                  type="text"
                  placeholder="Ask us anything..."
                  className="flex-1 outline-none text-gray-700 placeholder:text-gray-400"
                  disabled
                />
                <button className="w-12 h-12 bg-gray-900 rounded-full flex items-center justify-center hover:bg-gray-800 transition-colors">
                  <span className="text-white text-xl">→</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
