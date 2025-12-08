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
    <section className="py-16 md:py-24 relative overflow-hidden bg-slate-50/50">
      {/* Background Color Blocks */}
      <div className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none">
        {/* Top Right Block */}
        <div className="absolute top-0 right-0 w-[800px] h-[600px] bg-orange-50 rounded-bl-[100px] opacity-60"></div>
        {/* Bottom Left Block */}
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-amber-50 rounded-tr-[100px] opacity-60"></div>
        {/* Center Accent Block */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[400px] bg-white rounded-full blur-3xl opacity-40"></div>
        
        {/* Grid Pattern Overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      </div>

      <div className="container mx-auto px-6 md:px-8 relative z-10">
        <div className="text-center mb-12 md:mb-20">
          <div className="inline-block mb-4">
            <span className="px-4 py-1.5 rounded-full bg-white border border-orange-100 text-orange-700 text-xs font-medium tracking-wide uppercase shadow-sm">
              Process
            </span>
          </div>
          <h2 className="text-slate-900 mb-4 text-3xl md:text-5xl font-bold tracking-tight font-display">
            How it Works
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center max-w-6xl mx-auto">
          {/* Left side - Text */}
          <div className="relative bg-white/60 backdrop-blur-sm p-6 md:p-8 rounded-3xl border border-white/50 shadow-sm text-center lg:text-left">
            <h3 className="text-slate-900 mb-6 text-3xl md:text-4xl leading-tight font-bold">
              Start chatting
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-600 to-amber-600">with us.</span>
            </h3>
            <p className="text-slate-600 leading-relaxed text-base md:text-lg mb-8 font-light">
              Ask us for suggestions for any destination or ask us for an entire
              itinerary. Be as specific as you can about the types of
              experiences that interest you or take our quiz to determine your
              travel style.
            </p>
            
            <div className="flex items-center justify-center lg:justify-start gap-4">
               <button className="group flex items-center gap-2 px-6 py-3 bg-slate-900 text-white rounded-full font-medium hover:bg-black transition-all hover:shadow-lg hover:-translate-y-0.5">
                 Take the quiz
                 <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
               </button>
            </div>
          </div>

          {/* Right side - Interest bubbles with image */}
          <div className="relative scale-75 md:scale-100 origin-center">
            {/* Center image placeholder */}
            <div className="relative z-20 w-48 h-48 rounded-full bg-white mx-auto mb-8 flex items-center justify-center overflow-hidden border-4 border-white shadow-2xl shadow-orange-900/10">
              <div className="absolute inset-0 bg-gradient-to-br from-orange-50 to-amber-50"></div>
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
                const radius = 180; // Slightly reduced radius for tighter packing
                const x = Math.cos(angle) * radius;
                const y = Math.sin(angle) * radius;

                return (
                  <div
                    key={index}
                    className="absolute w-20 h-20 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl hover:scale-110 transition-all duration-300 cursor-pointer border-2 border-white group bg-white"
                    style={{
                      left: `calc(50% + ${x}px - 2.5rem)`,
                      top: `calc(50% + ${y}px - 2.5rem)`,
                    }}
                  >
                    <img
                      src={interest.image}
                      alt={interest.label}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 opacity-90 group-hover:opacity-100"
                    />
                    <div className="absolute inset-0 bg-black/20 group-hover:bg-transparent transition-colors"></div>
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40">
                       <Icon className="w-6 h-6 text-white drop-shadow-md" />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Chat input mockup */}
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-8 w-full max-w-md z-30">
              <div className="bg-white border border-gray-100 rounded-full px-6 py-4 flex items-center gap-4 shadow-xl shadow-orange-900/5">
                <input
                  type="text"
                  placeholder="Ask us anything..."
                  className="flex-1 outline-none bg-transparent text-slate-700 placeholder:text-slate-400"
                  disabled
                />
                <button className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center hover:bg-orange-600 transition-all duration-300 transform hover:scale-105 shadow-lg shadow-orange-500/30">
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
