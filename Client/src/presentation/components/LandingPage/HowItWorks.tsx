//import { ImageWithFallback } from "./figma/ImageWithFallback";
import {
  Palmtree,
  Theater,
  UtensilsCrossed,
  Building2,
  Bike,
  Waves,
  ArrowRight,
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
    <section className="py-32 bg-white relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-0 w-96 h-96 bg-gray-50 rounded-full blur-3xl opacity-60 -translate-x-1/2"></div>
        <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-slate-50 rounded-full blur-3xl opacity-60 translate-x-1/2"></div>
      </div>

      <div className="container mx-auto px-12 relative z-10">
        <div className="text-center mb-24">
          <span className="text-gray-900 font-semibold tracking-wider text-sm uppercase mb-4 block">Process</span>
          <h2 className="text-slate-900 mb-4 text-5xl font-bold tracking-tight">How it Works</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center max-w-7xl mx-auto">
          {/* Left side - Text */}
          <div className="relative">
            <h3 className="text-slate-900 mb-8 text-4xl leading-tight font-bold">
              Start chatting
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-900 to-slate-700">with us.</span>
            </h3>
            <p className="text-slate-600 leading-relaxed text-lg mb-8 font-light">
              Ask us for suggestions for any destination or ask us for an entire
              itinerary. Be as specific as you can about the types of
              experiences that interest you or take our quiz to determine your
              travel style.
            </p>
            
            <div className="flex items-center gap-4">
               <button className="group flex items-center gap-2 text-gray-900 font-medium hover:text-black transition-colors">
                 Take the quiz
                 <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
               </button>
            </div>
          </div>

          {/* Right side - Interest bubbles with image */}
          <div className="relative">
            {/* Center image placeholder */}
            <div className="relative z-20 w-48 h-48 rounded-full bg-white mx-auto mb-8 flex items-center justify-center overflow-hidden border-4 border-white shadow-2xl shadow-gray-500/20">
              <div className="absolute inset-0 bg-gradient-to-br from-gray-50 to-slate-50"></div>
              <img
                src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200&h=200&fit=crop"
                alt="Chat assistant"
                className="w-full h-full object-cover relative z-10"
              />
            </div>

            {/* Interest bubbles arranged in circular pattern */}
            <div className="relative h-[450px] -mt-12">
              {interests.map((interest, index) => {
                const Icon = interest.icon;
                const angle =
                  (index / interests.length) * 2 * Math.PI - Math.PI / 2;
                const radius = 200;
                const x = Math.cos(angle) * radius;
                const y = Math.sin(angle) * radius;

                return (
                  <div
                    key={index}
                    className="absolute w-24 h-24 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300 cursor-pointer border-2 border-white group"
                    style={{
                      left: `calc(50% + ${x}px - 3rem)`,
                      top: `calc(50% + ${y}px - 3rem)`,
                    }}
                  >
                    <img
                      src={interest.image}
                      alt={interest.label}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-slate-900/20 to-transparent flex items-end p-2 opacity-90 group-hover:opacity-100 transition-opacity">
                      <div className="flex items-center gap-1 text-white text-[10px] font-medium">
                        <Icon className="w-3 h-3" />
                        <span className="line-clamp-1">{interest.label}</span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Chat input mockup */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-12 w-full max-w-md z-30">
              <div className="bg-white/80 backdrop-blur-md border border-white/50 rounded-full px-6 py-4 flex items-center gap-4 shadow-xl shadow-gray-500/10">
                <input
                  type="text"
                  placeholder="Ask us anything..."
                  className="flex-1 outline-none bg-transparent text-slate-700 placeholder:text-slate-400"
                  disabled
                />
                <button className="w-10 h-10 bg-gradient-to-r from-gray-900 to-slate-800 rounded-full flex items-center justify-center hover:shadow-lg hover:shadow-gray-500/30 transition-all duration-300 transform hover:scale-105">
                  <ArrowRight className="w-5 h-5 text-white" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
