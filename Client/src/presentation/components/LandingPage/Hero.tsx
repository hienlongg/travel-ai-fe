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
    <div className="relative bg-gradient-to-br from-gray-50 via-white to-slate-50 min-h-[90vh] overflow-hidden">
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
      <div className="relative container mx-auto px-12 pt-48 pb-24 z-10">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gray-50 border border-gray-200 text-gray-900 text-sm font-medium mb-8 animate-fade-in-up">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-gray-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-gray-900"></span>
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
              className="group relative px-10 py-4 bg-gradient-to-r from-gray-900 to-slate-800 text-white rounded-full hover:shadow-xl hover:shadow-gray-500/30 transition-all duration-300 text-lg font-medium overflow-hidden"
            >
              <span className="relative z-10 flex items-center gap-2">
                Start chatting
                <Sparkles className="w-4 h-4 transition-transform group-hover:rotate-12" />
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-slate-800 to-gray-900 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </button>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-0 right-0 -translate-y-1/4 translate-x-1/4 w-[800px] h-[800px] bg-gray-100/50 rounded-full blur-3xl opacity-50 pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 translate-y-1/4 -translate-x-1/4 w-[600px] h-[600px] bg-slate-100/50 rounded-full blur-3xl opacity-50 pointer-events-none"></div>
      
      {/* Gradient overlay at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent"></div>
    </div>
  );
}
