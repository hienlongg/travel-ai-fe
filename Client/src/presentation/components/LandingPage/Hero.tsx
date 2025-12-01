import { Sparkles } from "lucide-react";

interface HeroProps {
  onStartChat: () => void;
}

export function Hero({ onStartChat }: HeroProps) {
  return (
    <div className="relative bg-white min-h-[90vh] overflow-hidden">
      {/* Navigation */}
      <nav className="absolute top-0 left-0 right-0 px-12 py-8 flex items-center justify-between z-20">
        <div className="flex items-center gap-2">
          <Sparkles className="w-6 h-6 text-gray-900" />
          <span className="text-gray-900">VoyAIage.</span>
        </div>
        <div className="flex items-center gap-10">
          <a
            href="#"
            className="text-gray-600 text-sm hover:text-gray-900 transition-colors"
          >
            About Us
          </a>
          <a
            href="#"
            className="text-gray-600 text-sm hover:text-gray-900 transition-colors"
          >
            Contact
          </a>
          <a
            href="#"
            className="text-gray-600 text-sm hover:text-gray-900 transition-colors"
          >
            Dev
          </a>
          <div className="flex items-center gap-4 ml-6">
            <button className="px-5 py-2 text-gray-600 text-sm hover:text-gray-900 transition-colors">
              Get app
            </button>
            <button className="px-5 py-2 text-gray-600 text-sm hover:text-gray-900 transition-colors">
              Log in
            </button>
            <button className="px-6 py-2.5 bg-gray-900 text-white rounded-full text-sm hover:bg-gray-800 transition-colors">
              Register
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Content */}
      <div className="relative container mx-auto px-12 pt-48 pb-24 z-10">
        <div className="max-w-2xl">
          <h1 className="text-gray-900 mb-8 leading-tight text-7xl">
            Travel
            <br />
            differently.
          </h1>

          <p className="text-gray-600 mb-12 text-xl leading-relaxed">
            VoyAIage brings the world to you and empowers
            <br />
            you to experience it <span className="italic">your</span> way.
          </p>

          {/* CTA Button */}
          <div className="flex items-center gap-6">
            <button
              onClick={onStartChat}
              className="px-10 py-4 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition-colors text-lg"
            >
              Start chatting
            </button>
          </div>
        </div>
      </div>

      {/* Gradient overlay at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-gray-50 to-transparent"></div>
    </div>
  );
}
