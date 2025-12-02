import { Sparkles } from "lucide-react";
import { useEffect, useState } from "react";

interface HeroProps {
  onStartChat: () => void;
}

export function Hero({ onStartChat }: HeroProps) {
  const [displayText, setDisplayText] = useState("");
  const fullText = "differently.";

  useEffect(() => {
    let currentIndex = 0;
    const interval = setInterval(() => {
      if (currentIndex <= fullText.length) {
        setDisplayText(fullText.slice(0, currentIndex));
        currentIndex++;
      } else {
        clearInterval(interval);
      }
    }, 150); // Adjust typing speed here

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative bg-gradient-to-br from-orange-50 via-white to-amber-50 min-h-[90vh] overflow-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 px-12 py-6 flex items-center justify-between z-50 bg-white/70 backdrop-blur-md border-b border-white/20 shadow-sm transition-all duration-300">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-gradient-to-tr from-gray-900 to-slate-800 rounded-lg shadow-lg shadow-gray-500/20">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <span className="text-slate-900 font-bold text-xl tracking-tight">VoyAIage.</span>
        </div>
        <div className="flex items-center gap-10">
          <a
            href="#"
            className="text-slate-600 text-sm font-medium hover:text-black transition-colors"
          >
            About Us
          </a>
          <a
            href="#"
            className="text-slate-600 text-sm font-medium hover:text-black transition-colors"
          >
            Contact
          </a>
          <a
            href="#"
            className="text-slate-600 text-sm font-medium hover:text-black transition-colors"
          >
            Dev
          </a>
          <div className="flex items-center gap-4 ml-6">
            <button className="px-5 py-2 text-slate-600 text-sm font-medium hover:text-black transition-colors">
              Get app
            </button>
            <button className="px-5 py-2 text-slate-600 text-sm font-medium hover:text-black transition-colors">
              Log in
            </button>
            <button className="px-6 py-2.5 bg-slate-900 text-white rounded-full text-sm font-medium hover:bg-black transition-all hover:shadow-lg hover:-translate-y-0.5">
              Register
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Content */}
      <div className="relative container mx-auto px-12 pt-32 pb-24 z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="max-w-3xl">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/60 border border-orange-100 text-gray-900 text-sm font-medium mb-8 animate-fade-in-up backdrop-blur-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
              </span>
              AI-Powered Travel Planning
            </div>
            
            <h1 className="text-slate-900 mb-8 leading-[1.1] text-7xl font-bold tracking-tight min-h-[160px]">
              Travel
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gray-900 to-slate-700">
                {displayText}
              </span>
              <span className="animate-pulse text-slate-700">|</span>
            </h1>

            <p className="text-slate-600 mb-12 text-xl leading-relaxed max-w-xl font-light">
              VoyAIage brings the world to you and empowers
              <br />
              you to experience it <span className="italic font-medium text-slate-900">your</span> way.
            </p>

            {/* CTA Button */}
            <div className="flex items-center gap-6">
              <button
                onClick={onStartChat}
                className="group relative px-10 py-4 bg-gradient-to-r from-gray-900 to-slate-800 text-white rounded-full hover:shadow-xl hover:shadow-orange-500/20 transition-all duration-300 text-lg font-medium overflow-hidden"
              >
                <span className="relative z-10 flex items-center gap-2">
                  Start chatting
                  <Sparkles className="w-4 h-4 transition-transform group-hover:rotate-12" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-slate-800 to-gray-900 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </button>
            </div>
          </div>

          {/* Right Side Image Composition */}
          <div className="relative hidden lg:block h-[600px] w-full perspective-1000">
            {/* Main Image */}
            <div className="absolute top-0 right-0 w-4/5 h-4/5 rounded-[2.5rem] overflow-hidden shadow-2xl shadow-orange-900/10 rotate-3 transition-all duration-700 hover:rotate-0 hover:scale-[1.02] z-10">
              <img 
                src="https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?q=80&w=1000&auto=format&fit=crop" 
                alt="Travel Landscape" 
                className="w-full h-full object-cover transition-all duration-700" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent opacity-50"></div>
            </div>
            
            {/* Secondary Image */}
            <div className="absolute bottom-8 left-4 w-3/5 h-3/5 rounded-[2rem] overflow-hidden shadow-2xl shadow-orange-900/10 -rotate-6 transition-all duration-700 hover:rotate-0 hover:scale-[1.02] border-8 border-white z-20">
              <img 
                src="https://images.unsplash.com/photo-1501785888041-af3ef285b470?q=80&w=1000&auto=format&fit=crop" 
                alt="Travel Lifestyle" 
                className="w-full h-full object-cover transition-all duration-700" 
              />
            </div>

            {/* Floating Badge */}
            <div className="absolute top-1/4 left-0 bg-white/90 backdrop-blur-md p-4 rounded-2xl shadow-xl shadow-orange-900/5 animate-bounce z-30 border border-white/50">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-orange-50 rounded-full flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-orange-600" />
                </div>
                <div>
                  <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">Top Pick</p>
                  <p className="text-base font-bold text-slate-900">Kyoto, Japan</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-[800px] h-[800px] bg-orange-100/40 rounded-full blur-3xl opacity-50 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 translate-y-1/4 -translate-x-1/4 w-[600px] h-[600px] bg-amber-100/40 rounded-full blur-3xl opacity-50 pointer-events-none"></div>
      
      {/* Gradient overlay at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent"></div>
    </div>
  );
}
