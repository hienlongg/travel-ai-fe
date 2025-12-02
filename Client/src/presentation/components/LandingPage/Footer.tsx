export function Footer() {
  return (
    <footer className="bg-white border-t border-slate-100">
      <div className="container mx-auto px-8 py-10">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          
          {/* Left Column: Brand */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            
            {/* Brand name */}
            <span className="text-slate-900 font-bold text-xl tracking-tight">
              VoyAIage.
            </span>

            {/* Description text */}
            <p className="text-slate-500 text-sm leading-relaxed max-w-xs">
              Experience the world your way with AI-powered travel planning
              that adapts to your unique style and preferences.
            </p>
          </div>

          {/* Right Column: Copyright */}
          <p className="text-slate-400 text-sm font-medium text-center md:text-right">
            © 2025 VoyAIage, Inc. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
