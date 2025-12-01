import { Sparkles, Instagram, Facebook, Twitter, Youtube } from "lucide-react";

const footerLinks = {
  "For Business": [
    "Overview",
    "Destinations",
    "How it Works",
    "Packages",
    "Book a demo",
  ],
  Company: ["About", "Team", "Press", "Media Kit", "Contact", "Help"],
};

const partners = [
  { name: "priceline", color: "#2563EB" },
  { name: "Tripadvisor", color: "#34E0A1" },
  { name: "Google", color: "#DB4437" },
  { name: "viator", color: "#00AA6C" },
];

export function Footer() {
  return (
    <footer className="bg-white border-t border-slate-100">
      {/* Partners Section */}
      <div className="border-b border-slate-100 py-16 bg-slate-50/50">
        <div className="container mx-auto px-8">
          <div className="flex items-center justify-center gap-16 flex-wrap opacity-70 grayscale hover:grayscale-0 transition-all duration-500">
            {partners.map((partner) => (
              <div
                key={partner.name}
                className="text-2xl font-bold tracking-tight"
                style={{ color: partner.color }}
              >
                {partner.name}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container mx-auto px-8 py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-20">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <div className="p-1.5 bg-gradient-to-tr from-gray-900 to-slate-800 rounded-lg shadow-md">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <span className="text-slate-900 font-bold text-xl tracking-tight">VoyAIage.</span>
            </div>
            <p className="text-slate-500 text-sm leading-relaxed max-w-xs mb-8">
              Experience the world your way with AI-powered travel planning that adapts to your unique style and preferences.
            </p>
            
            <div className="flex items-center gap-4">
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-black hover:text-white transition-all duration-300"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-black hover:text-white transition-all duration-300"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-black hover:text-white transition-all duration-300"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-black hover:text-white transition-all duration-300"
              >
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-slate-900 mb-6 text-sm font-semibold uppercase tracking-wider">{category}</h4>
              <ul className="space-y-4">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-slate-500 hover:text-black transition-colors text-sm font-medium"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          
           {/* QR Code & App Download */}
          <div>
             <h4 className="text-slate-900 mb-6 text-sm font-semibold uppercase tracking-wider">Get the App</h4>
             <div className="flex items-center gap-4 mb-4">
              <div className="w-24 h-24 bg-white border border-slate-200 rounded-xl flex items-center justify-center shadow-sm p-2">
                <div className="w-full h-full bg-slate-900 rounded-lg grid grid-cols-3 gap-1 p-1">
                  {[...Array(9)].map((_, i) => (
                    <div key={i} className="bg-white rounded-[1px]"></div>
                  ))}
                </div>
              </div>
            </div>
            <p className="text-slate-500 text-xs">Scan to download our app and start your journey.</p>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-slate-100 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-slate-400 text-sm font-medium">© 2025 VoyAIage, Inc. All rights reserved.</p>

          <div className="flex items-center gap-8">
            <a
              href="#"
              className="text-slate-400 hover:text-black transition-colors text-sm font-medium"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-slate-400 hover:text-black transition-colors text-sm font-medium"
            >
              Terms of Service
            </a>
            <a
              href="#"
              className="text-slate-400 hover:text-black transition-colors text-sm font-medium"
            >
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
