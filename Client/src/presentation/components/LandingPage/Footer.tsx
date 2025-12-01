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
    <footer className="bg-white border-t border-gray-200">
      {/* Partners Section */}
      <div className="border-b border-gray-200 py-16">
        <div className="container mx-auto px-8">
          <div className="flex items-center justify-center gap-16 flex-wrap">
            {partners.map((partner) => (
              <div
                key={partner.name}
                className="text-2xl"
                style={{ color: partner.color }}
              >
                {partner.name}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container mx-auto px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-8">
              <Sparkles className="w-6 h-6 text-gray-900" />
              <span className="text-gray-900">mindtrip.</span>
            </div>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h4 className="text-gray-900 mb-4 text-sm italic">{category}</h4>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link}>
                    <a
                      href="#"
                      className="text-gray-600 hover:text-blue-600 transition-colors text-sm"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* QR Code & App Download */}
        <div className="flex items-center gap-4 mb-12">
          <div className="w-20 h-20 bg-gray-900 rounded-lg flex items-center justify-center">
            <div className="w-16 h-16 bg-white rounded grid grid-cols-3 gap-1 p-1">
              {[...Array(9)].map((_, i) => (
                <div key={i} className="bg-gray-900 rounded-sm"></div>
              ))}
            </div>
          </div>
          <div>
            <p className="text-gray-900 text-sm">Get our iOS app</p>
          </div>
        </div>

        {/* Bottom */}
        <div className="pt-8 border-t border-gray-200 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-gray-500 text-sm">© 2025 Mindtrip, Inc.</p>

          <div className="flex items-center gap-6">
            <a
              href="#"
              className="text-gray-500 hover:text-blue-600 transition-colors text-sm"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-gray-500 hover:text-blue-600 transition-colors text-sm"
            >
              Terms of Service
            </a>
          </div>

          <div className="flex items-center gap-4">
            <a
              href="#"
              className="text-gray-900 hover:text-blue-600 transition-colors"
            >
              <Instagram className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="text-gray-900 hover:text-blue-600 transition-colors"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
              </svg>
            </a>
            <a
              href="#"
              className="text-gray-900 hover:text-blue-600 transition-colors"
            >
              <Facebook className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="text-gray-900 hover:text-blue-600 transition-colors"
            >
              <Twitter className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="text-gray-900 hover:text-blue-600 transition-colors"
            >
              <Youtube className="w-5 h-5" />
            </a>
            <a
              href="#"
              className="text-gray-900 hover:text-blue-600 transition-colors"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
